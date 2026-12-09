// Reads public channel data from the YouTube Data API and writes data/channel.json.
// Never invents a number: if the call fails, it keeps the previous file and marks it stale.
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';

const KEY = process.env.YT_API_KEY;
const CHANNEL_ID = process.env.YT_CHANNEL_ID || 'UCrIDts22c7LOnm2c-N4Dfmw';
const OUT = 'public/data/channel.json';
const API = 'https://www.googleapis.com/youtube/v3';

function fail(msg) {
  console.error('fetch-youtube:', msg);
  if (existsSync(OUT)) {
    const prev = JSON.parse(readFileSync(OUT, 'utf8'));
    prev.stale = true;
    prev.last_error = msg;
    writeFileSync(OUT, JSON.stringify(prev, null, 2) + '\n');
  }
  process.exit(0); // do not break the deploy; the page shows the last good read as stale
}

if (!KEY) fail('YT_API_KEY is not set');

const get = async (path, params) => {
  const url = new URL(`${API}/${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  url.searchParams.set('key', KEY);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${path} ${res.status} ${await res.text()}`);
  return res.json();
};

try {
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
  const out = {
    fetched_at: new Date().toISOString(),
    stale: false,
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
  mkdirSync('public/data', { recursive: true });
  writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log('wrote', OUT, videos.length, 'videos');
} catch (e) {
  fail(String(e.message || e));
}
