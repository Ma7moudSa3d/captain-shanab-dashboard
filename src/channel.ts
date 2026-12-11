import { useEffect, useState } from 'react';

export type ChannelFile = {
  fetched_at?: string;
  stale?: boolean;
  last_error?: string;
  channel?: {
    id?: string;
    title?: string;
    handle?: string;
    subscribers?: string | null;
    hidden_subscriber_count?: boolean | null;
    views?: string | null;
    video_count?: string | null;
    avatar?: string | null;
  };
  videos?: {
    id: string;
    title?: string;
    published_at?: string;
    duration?: string;
    thumbnail?: string | null;
    views?: string | null;
    likes?: string | null;
    comments?: string | null;
    privacy?: string | null;
  }[];
};

let cache: ChannelFile | null = null;
let inflight: Promise<ChannelFile | null> | null = null;

function load(): Promise<ChannelFile | null> {
  if (cache) return Promise.resolve(cache);
  if (inflight) return inflight;
  inflight = fetch('./data/channel.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((json) => { cache = json; return json; })
    .catch(() => null);
  return inflight;
}

export function useChannel(): ChannelFile | null {
  const [data, setData] = useState<ChannelFile | null>(cache);
  useEffect(() => { let live = true; load().then((d) => { if (live) setData(d); }); return () => { live = false; }; }, []);
  return data;
}

const timeFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit' });
const dateFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long' });

export function stampFrom(iso?: string): { time: string; date: string; short: string } | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const time = timeFmt.format(d);
  const date = dateFmt.format(d);
  return { time, date, short: `${time} · ${date}` };
}

export type TikTokFile = {
  fetched_at?: string;
  stale?: boolean;
  last_error?: string;
  source?: string;
  profile?: { handle?: string; nickname?: string; url?: string; avatar?: string | null };
  stats?: { followers?: string | null; likes?: string | null; videos?: string | null };
};

let ttCache: TikTokFile | null = null;
let ttInflight: Promise<TikTokFile | null> | null = null;

function loadTikTok(): Promise<TikTokFile | null> {
  if (ttCache) return Promise.resolve(ttCache);
  if (ttInflight) return ttInflight;
  ttInflight = fetch('./data/tiktok.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((json) => { ttCache = json; return json; })
    .catch(() => null);
  return ttInflight;
}

export function useTikTok(): TikTokFile | null {
  const [data, setData] = useState<TikTokFile | null>(ttCache);
  useEffect(() => { let live = true; loadTikTok().then((d) => { if (live) setData(d); }); return () => { live = false; }; }, []);
  return data;
}

export type StatusFile = {
  updated_at?: string;
  notice?: string;
  working_on?: { id: string; title: string; state: string; detail?: string; badge?: string }[];
};

export function useStatus(): StatusFile | null {
  const [data, setData] = useState<StatusFile | null>(null);
  useEffect(() => {
    let live = true;
    fetch('./data/status.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (live) setData(j); })
      .catch(() => {});
    return () => { live = false; };
  }, []);
  return data;
}
