// Reads public channel data and writes public/data/channel.json.
// Two sources: the YouTube Data API when YT_API_KEY is set, otherwise the
// public RSS feed plus the channel page. Never invents a number: if a read
// fails it keeps the previous file and marks it stale.
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';

const KEY = process.env.YT_API_KEY;
const CHANNEL_ID = process.env.YT_CHANNEL_ID || 'UCrIDts22c7LOnm2c-N4Dfmw';
const HANDLE = process.env.YT_HANDLE || '@captain.shanab';
const OUT = 'public/data/channel.json';
const API = 'https://www.googleapis.com/youtube/v3';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

function prev() {
  try { return existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null; } catch { return null; }
}
function save(o) {
  mkdirSync('public/data', { recursive: true });
  writeFileSync(OUT, JSON.stringify(o, null, 2) + '\n');
}
function fail(msg) {
  console.error('fetch-youtube:', msg);
  const p = prev();
  if (p) { p.stale = true; p.last_error = msg; save(p); }
  process.exit(0); // do not break the deploy; the page shows the last good read as stale
}

const decode = (s) => s
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const pick = (s, re) => { const m = s.match(re); return m ? m[1] : null; };

async function viaApi() {
  const get = async (path, params) => {
    const url = new URL(`${API}/${path}`);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    url.searchParams.set('key', KEY);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${path} ${res.status} ${await res.text()}`);
    return res.json();
  };
  const ch = await get('channels', { part: 'snippet,statistics,contentDetails', id: CHANNEL_ID });
  const c = ch.items?.[0];
  if (!c) throw new Error('channel not found');
  const uploads = c.contentDetails?.relatedPlaylists?.uploads;
  const items = uploads
    ? (await get('playlistItems', { part: 'snippet,contentDetails', playlistId: uploads, maxResults: '20' })).items ?? []
    : [];
  const ids = items.map((i) => i.contentDetails?.videoId).filter(Boolean);
  const details = ids.length
    ? (await get('videos', { part: 'snippet,statistics,contentDetails,status', id: ids.join(',') })).items ?? []
    : [];
  const videos = details.map((v) => ({
    id: v.id,
    title: v.snippet?.title ?? '',
    published_at: v.snippet?.publishedAt ?? '',
    duration: v.contentDetails?.duration ?? '',
    thumbnail: v.snippet?.thumbnails?.high?.url ?? v.snippet?.thumbnails?.medium?.url ?? null,
    views: v.statistics?.viewCount ?? null,
    likes: v.statistics?.likeCount ?? null,
    comments: v.statistics?.commentCount ?? null,
    privacy: v.status?.privacyStatus ?? null,
  }));
  return {
    stats_source: 'youtube-data-api',
    channel_read_at: new Date().toISOString(),
    channel: {
      id: c.id,
      title: c.snippet?.title ?? '',
      handle: c.snippet?.customUrl ?? '',
      description: c.snippet?.description ?? '',
      avatar: c.snippet?.thumbnails?.high?.url ?? null,
      banner: c.brandingSettings?.image?.bannerExternalUrl ?? null,
      subscribers: c.statistics?.subscriberCount ?? null,
      hidden_subscriber_count: c.statistics?.hiddenSubscriberCount ?? null,
      views: c.statistics?.viewCount ?? null,
      video_count: c.statistics?.videoCount ?? null,
    },
    videos,
  };
}

async function viaFeed() {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, {
    headers: { 'user-agent': UA },
  });
  if (!res.ok) throw new Error(`feed ${res.status}`);
  const xml = await res.text();
  const feedTitle = decode(pick(xml, /<title>([^<]*)<\/title>/) || '');
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => m[1]);
  const videos = entries.map((e) => {
    const id = pick(e, /<yt:videoId>([^<]+)</);
    return {
      id,
      title: decode(pick(e, /<media:title>([^<]*)</) || pick(e, /<title>([^<]*)</) || ''),
      published_at: pick(e, /<published>([^<]+)</),
      duration: null,
      thumbnail: id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null,
      views: pick(e, /<media:statistics views="(\d+)"/),
      likes: pick(e, /<media:starRating count="(\d+)"/),
      comments: null,
      privacy: 'public',
    };
  }).filter((v) => v.id);

  // The channel page carries the subscriber and video counts; the feed does not.
  let subscribers = null, video_count = null, avatar = null, title = feedTitle;
  try {
    const r = await fetch(`https://www.youtube.com/${HANDLE}?hl=en&gl=US`, { headers: { 'user-agent': UA } });
    if (r.ok) {
      const html = await r.text();
      const label = html.match(/"accessibilityLabel":"([^"]*subscribers?[^"]*)"/);
      const sub = html.match(/"content":"([\d.,]+[KM]?) subscribers?"/);
      const vid = html.match(/"content":"([\d.,]+[KM]?) videos?"/);
      if (sub) subscribers = sub[1].replace(/,/g, '');
      else if (label) { const n = label[1].match(/[\d.,]+[KM]?/); if (n) subscribers = n[0].replace(/,/g, ''); }
      if (vid) video_count = vid[1].replace(/,/g, '');
      else if (label) { const n = label[1].match(/([\d.,]+[KM]?) videos?/); if (n) video_count = n[1].replace(/,/g, ''); }
      const av = html.match(/"avatar":\{"thumbnails":\[\{[^}]*"url":"([^"]+)"/);
      if (av) avatar = av[1];
    }
  } catch { /* keep the previous channel block below */ }

  const p = prev();
  const known = p?.channel || {};
  return {
    stats_source: 'youtube-rss',
    channel_read_at: subscribers != null ? new Date().toISOString() : (p?.channel_read_at ?? null),
    channel: {
      id: CHANNEL_ID,
      title: title || known.title || '',
      handle: HANDLE,
      description: known.description ?? '',
      avatar: avatar || known.avatar || null,
      banner: known.banner ?? null,
      subscribers: subscribers ?? known.subscribers ?? null,
      hidden_subscriber_count: false,
      views: known.views ?? null,
      video_count: video_count ?? known.video_count ?? null,
    },
    videos,
  };
}

try {
  const out = {
    fetched_at: new Date().toISOString(),
    stale: false,
    ...(KEY ? await viaApi() : await viaFeed()),
  };
  save(out);
  console.log('wrote', OUT, out.videos.length, 'videos via', out.stats_source);
} catch (e) {
  fail(String(e.message || e));
}
