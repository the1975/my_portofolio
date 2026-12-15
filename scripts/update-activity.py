#!/usr/bin/env python3
"""Mengambil data aktivitas (GitHub + Spotify) dan menyimpannya ke data/activity.json.
Dijalankan oleh GitHub Action (.github/workflows/activity.yml), jadi tidak ada API key di website.
Kalau satu bagian gagal, data lama bagian itu dipertahankan.

GitHub : kontribusi lewat GraphQL (token Action), cadangan: halaman kontribusi publik, lalu jogruber.
Spotify: kalau secret SPOTIFY_CLIENT_ID + SPOTIFY_CLIENT_SECRET diisi -> API resmi Spotify,
         kalau tidak -> membaca halaman embed playlist publik (tanpa API key)."""
import base64, json, os, re, sys, urllib.parse, urllib.request
from datetime import date

UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'
OUT = 'data/activity.json'
LEVELS = {'NONE': 0, 'FIRST_QUARTILE': 1, 'SECOND_QUARTILE': 2, 'THIRD_QUARTILE': 3, 'FOURTH_QUARTILE': 4}
LIMIT = 4  # jumlah lagu yang ditampilkan


def http(url, headers=None, body=None, form=None):
    h = {'User-Agent': UA}
    h.update(headers or {})
    data = None
    if body is not None:
        data = json.dumps(body).encode()
        h['Content-Type'] = 'application/json'
    elif form is not None:
        data = urllib.parse.urlencode(form).encode()
        h['Content-Type'] = 'application/x-www-form-urlencoded'
    with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=h), timeout=30) as r:
        return r.read().decode('utf-8', 'replace')


def read_config(src):
    user = re.search(r"github:\s*'([^']+)'", src).group(1)
    playlists = re.findall(r"name:\s*'([^']+)',\s*id:\s*'([^']+)'", src)
    return user, playlists


# ---------- GitHub ----------
def parse_calendar(res):
    weeks = res['data']['user']['contributionsCollection']['contributionCalendar']['weeks']
    return [[d['date'], d['contributionCount'], LEVELS.get(d['contributionLevel'], 0)] for w in weeks for d in w['contributionDays']]


def parse_contrib_html(html):
    """halaman publik https://github.com/users/<user>/contributions (tanpa token)"""
    counts = {}
    for m in re.finditer(r'<tool-tip\b[^>]*?\bfor="([^"]+)"[^>]*>\s*([^<]*?)\s*</tool-tip>', html):
        n = re.match(r'(No|\d[\d,.]*)\s+contribution', m.group(2))
        if n:
            counts[m.group(1)] = 0 if n.group(1) == 'No' else int(re.sub(r'\D', '', n.group(1)))
    if not counts:
        return None
    days = []
    for m in re.finditer(r'<td\b[^>]*>', html):
        tag = m.group(0)
        d = re.search(r'data-date="(\d{4}-\d\d-\d\d)"', tag)
        lv = re.search(r'data-level="(\d)"', tag)
        i = re.search(r'\bid="([^"]+)"', tag)
        if d and lv:
            days.append([d.group(1), counts.get(i.group(1), 0) if i else 0, int(lv.group(1))])
    days.sort()
    return days if len(days) > 300 else None


def parse_jogruber(res):
    return [[d['date'], d['count'], d['level']] for d in res['contributions']] or None


def top_langs(repos):
    m = {}
    for r in repos:
        if not r.get('fork') and r.get('language'):
            m[r['language']] = m.get(r['language'], 0) + 1
    return sorted(m.items(), key=lambda kv: -kv[1])


def github(user, token):
    auth = {'Authorization': 'bearer ' + token} if token else {}
    out = {}
    days = None
    if token:
        try:
            q = 'query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount contributionLevel}}}}}}'
            days = parse_calendar(json.loads(http('https://api.github.com/graphql', auth, {'query': q, 'variables': {'l': user}})))
        except Exception as e:
            print('! kontribusi (GraphQL) gagal:', e)
    if not days:
        try:
            days = parse_contrib_html(http(f'https://github.com/users/{user}/contributions'))
            print('kontribusi dari halaman publik GitHub' if days else '! halaman kontribusi tidak terbaca')
        except Exception as e:
            print('! kontribusi (halaman publik) gagal:', e)
    if not days:
        try:
            days = parse_jogruber(json.loads(http(f'https://github-contributions-api.jogruber.de/v4/{user}?y=last')))
            print('kontribusi dari jogruber' if days else '! jogruber kosong')
        except Exception as e:
            print('! kontribusi (jogruber) gagal:', e)
    if days:
        out['days'] = days
    try:
        out['repoCount'] = json.loads(http(f'https://api.github.com/users/{user}', auth))['public_repos']
        out['langs'] = [list(x) for x in top_langs(json.loads(http(f'https://api.github.com/users/{user}/repos?per_page=100&sort=pushed', auth)))]
    except Exception as e:
        print('! repositori GitHub gagal:', e)
    return out


# ---------- Spotify ----------
def mmss(ms):
    s = int(ms) // 1000
    return f'{s // 60}:{s % 60:02d}'


def find_entity(o):
    """cari objek yang punya trackList (struktur halaman embed Spotify bisa berubah, jadi dicari rekursif)"""
    if isinstance(o, dict):
        if isinstance(o.get('trackList'), list):
            return o
        for v in o.values():
            r = find_entity(v)
            if r:
                return r
    elif isinstance(o, list):
        for v in o:
            r = find_entity(v)
            if r:
                return r
    return None


def parse_embed(html, limit=LIMIT):
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S)
    ent = find_entity(json.loads(m.group(1)))
    tracks = []
    for t in ent['trackList']:
        tid = (t.get('uri') or '').split(':')[-1]
        if not t.get('title') or not tid:
            continue
        tracks.append({'title': t['title'], 'artist': (t.get('subtitle') or '').replace('\u00a0', ' '),
                       'time': mmss(t['duration']) if t.get('duration') else '', 'id': tid})
        if len(tracks) == limit:
            break
    return (ent.get('name') or ent.get('title') or ''), tracks


def spotify_embed(pid):
    title, tracks = parse_embed(http(f'https://open.spotify.com/embed/playlist/{pid}'))
    for t in tracks:
        t['url'] = f"https://open.spotify.com/track/{t['id']}"
        try:  # sampul lagu lewat oEmbed resmi Spotify (tanpa API key)
            t['cover'] = json.loads(http('https://open.spotify.com/oembed?url=' + t['url'])).get('thumbnail_url', '')
        except Exception as e:
            print('! sampul gagal:', t['title'], e)
            t['cover'] = ''
        del t['id']
    return {'title': title, 'url': f'https://open.spotify.com/playlist/{pid}', 'tracks': tracks}


def pick_cover(images):
    imgs = sorted([i for i in (images or []) if i.get('url')], key=lambda i: i.get('width') or 0)
    for i in imgs:
        if (i.get('width') or 0) >= 64:
            return i['url']
    return imgs[-1]['url'] if imgs else ''


def spotify_api(pid, cid, secret):
    basic = base64.b64encode(f'{cid}:{secret}'.encode()).decode()
    tok = json.loads(http('https://accounts.spotify.com/api/token', {'Authorization': 'Basic ' + basic}, form={'grant_type': 'client_credentials'}))['access_token']
    h = {'Authorization': 'Bearer ' + tok}
    name = json.loads(http(f'https://api.spotify.com/v1/playlists/{pid}?fields=name', h)).get('name', '')
    items = None
    for ep in ('tracks', 'items'):  # Spotify pernah mengganti nama endpoint ini
        try:
            items = json.loads(http(f'https://api.spotify.com/v1/playlists/{pid}/{ep}?limit={LIMIT * 3}', h)).get('items')
            if items:
                break
        except Exception as e:
            print(f'! /{ep} gagal:', e)
    tracks = []
    for it in items or []:
        t = it.get('track') or it.get('item') or {}
        if not t.get('id') or not t.get('name'):
            continue
        tracks.append({'title': t['name'], 'artist': ', '.join(a['name'] for a in t.get('artists', [])),
                       'time': mmss(t['duration_ms']) if t.get('duration_ms') else '',
                       'url': f"https://open.spotify.com/track/{t['id']}",
                       'cover': pick_cover((t.get('album') or {}).get('images'))})
        if len(tracks) == LIMIT:
            break
    return {'title': name, 'url': f'https://open.spotify.com/playlist/{pid}', 'tracks': tracks}


def spotify(pid):
    cid, secret = os.environ.get('SPOTIFY_CLIENT_ID', ''), os.environ.get('SPOTIFY_CLIENT_SECRET', '')
    if cid and secret:
        try:
            sp = spotify_api(pid, cid, secret)
            if sp['tracks']:
                print('Spotify: lewat API resmi')
                return sp
        except Exception as e:
            print('! Spotify API gagal, pindah ke halaman embed:', e)
    print('Spotify: lewat halaman embed')
    return spotify_embed(pid)


def main():
    user, playlists = read_config(open('js/data.js', encoding='utf-8').read())
    old = {}
    if os.path.exists(OUT):
        try:
            old = json.load(open(OUT, encoding='utf-8'))
        except Exception:
            old = {}
    prev = {p.get('name'): p for p in ((old.get('spotify') or {}).get('playlists') or [])}
    new = {'updated': date.today().isoformat(), 'github': dict(old.get('github') or {}), 'spotify': old.get('spotify')}
    got = github(user, os.environ.get('GH_TOKEN', ''))
    new['github'].update({k: v for k, v in got.items() if v is not None})
    lists = []
    for name, pid in playlists:  # semua playlist di PLAYLISTS (data.js), urutan sama
        try:
            sp = spotify(pid)
            if sp['tracks']:
                sp['name'] = name
                lists.append(sp)
                continue
            print('! playlist kosong / tidak terbaca:', name)
        except Exception as e:
            print('! Spotify gagal:', name, e)
        if name in prev:  # gagal -> pakai data lama playlist ini
            lists.append(prev[name])
    if lists:
        new['spotify'] = {'playlists': lists}
    if not new['github'] and not new['spotify']:
        print('Tidak ada data sama sekali.')
        sys.exit(1)
    os.makedirs('data', exist_ok=True)
    json.dump(new, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('OK:', {k: (len(v) if hasattr(v, '__len__') else v) for k, v in new['github'].items()}, '| playlist:', {p['name']: len(p['tracks']) for p in lists})


if __name__ == '__main__':
    main()
