// Reads the public TikTok profile (signed out) and writes public/data/tiktok.json.
// Only the three numbers the public profile shows: followers, likes, posts.
// Never invents a number: a failed read keeps the previous file and marks it stale.
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';

const HANDLE = process.env.TT_HANDLE || '@captain.shanab';
const OUT = 'public/data/tiktok.json';
const URL_ = `https://www.tiktok.com/${HANDLE}`;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

function prev() {
  try { return existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null; } catch { return null; }
}
function save(o) {
  mkdirSync('public/data', { recursive: true });
  writeFileSync(OUT, JSON.stringify(o, null, 2) + '\n');
}
function fail(msg) {
  console.error('fetch-tiktok:', msg);
  const p = prev();
  if (p) { p.stale = true; p.last_error = msg; save(p); }
  process.exit(0); // do not break the deploy; the page shows the last good read as stale
}

const num = (v) => (v === null || v === undefined || v === '' ? null : String(v));

async function read() {
  const res = await fetch(`${URL_}?lang=en`, {
    headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' },
  });
  if (!res.ok) throw new Error(`profile ${res.status}`);
  const html = await res.text();
  const m = html.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!m) throw new Error('no profile data in the page');
  const data = JSON.parse(m[1]);
  const info = data?.__DEFAULT_SCOPE__?.['webapp.user-detail']?.userInfo;
  if (!info?.user?.uniqueId) throw new Error('profile block missing');
  const s = info.stats ?? {};
  const stats = {
    followers: num(s.followerCount),
    likes: num(s.heartCount ?? s.heart),
    videos: num(s.videoCount),
  };
  if (stats.followers == null && stats.likes == null && stats.videos == null) throw new Error('no stats in the page');
  return {
    fetched_at: new Date().toISOString(),
    stale: false,
    source: 'tiktok-profile',
    profile: {
      handle: `@${info.user.uniqueId}`,
      nickname: info.user.nickname ?? '',
      url: URL_,
      avatar: info.user.avatarLarger ?? info.user.avatarMedium ?? null,
    },
    stats,
  };
}

try {
  const out = await read();
  save(out);
  console.log('wrote', OUT, JSON.stringify(out.stats));
} catch (e) {
  fail(String(e.message || e));
}
