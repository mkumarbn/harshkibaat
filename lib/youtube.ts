import "server-only";
import { channels, type Channel, type ChannelFeed, type Video } from "@/lib/channels";

const YOUTUBE_API = "https://www.googleapis.com/youtube/v3";
const FEED_LIMIT = 15;

export type ChannelStats = {
  subscribers: string;
  videos: string;
};

const STATS_TTL = 6 * 60 * 60 * 1000;
const STATS_RETRY = 15 * 60 * 1000;
// The channel page is over 2 MB, more than Next.js's fetch cache accepts, so the result
// is kept in memory instead; otherwise every page render downloads the page again.
let statsCache: { value: ChannelStats | null; expires: number } | null = null;

const UNITS: Record<string, string> = { thousand: "K", million: "M", billion: "B", k: "K", m: "M", b: "B" };
const COUNT = String.raw`([\d.,]+)\s*(thousand|million|billion|[kmb])?`;

function formatCount(number: string, unit?: string) {
  return `${number}${unit ? UNITS[unit.toLowerCase()] : ""}`;
}

// Reads the counts from the channel header only: the same page also lists the
// featured channels, each with its own subscriber and video counts.
function parseChannelStats(html: string): ChannelStats | null {
  const start = html.indexOf('"header":{"pageHeaderRenderer"');
  if (start === -1) return null;
  const header = html.slice(start, start + 40_000);

  // Current layout (Dec 2026): "accessibilityLabel":"1.12 million subscribers, 5.8K videos"
  const combined = header.match(new RegExp(`"accessibilityLabel":"${COUNT} subscribers?, ${COUNT} videos?"`, "i"));
  if (combined) {
    return { subscribers: formatCount(combined[1], combined[2]), videos: formatCount(combined[3], combined[4]) };
  }

  // Older layout: separate "1.12M subscribers" and "5.8K videos" parts.
  const subscribers = header.match(new RegExp(`"content":"${COUNT} subscribers?"`, "i"));
  const videos = header.match(new RegExp(`"content":"${COUNT} videos?"`, "i"));
  if (subscribers && videos) {
    return { subscribers: formatCount(subscribers[1], subscribers[2]), videos: formatCount(videos[1], videos[2]) };
  }
  return null;
}

// Subscriber and video counts for the homepage hero. Returns null (and the hero hides
// the counts) when YouTube can't be reached or changes its page layout.
export async function getChannelStats(): Promise<ChannelStats | null> {
  if (statsCache && statsCache.expires > Date.now()) return statsCache.value;

  let value: ChannelStats | null = null;
  try {
    const response = await fetch("https://www.youtube.com/@harshkibaatLIVE/featured", {
      headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en" },
      // Keeps the homepage static. Next.js will log that it can't cache the >2 MB page;
      // the in-memory cache above covers that.
      next: { revalidate: 21_600 },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      throw new Error(`YouTube channel page returned ${response.status}.`);
    }
    value = parseChannelStats(await response.text());
    if (!value) {
      throw new Error("the counts were not found in the channel page; YouTube may have changed its layout (see parseChannelStats in lib/youtube.ts).");
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    // A warning, not an error: the page still works without the counts.
    console.warn(`Harsh ki Baat LIVE subscriber/video counts are hidden: ${message}`);
  }

  statsCache = { value, expires: Date.now() + (value ? STATS_TTL : STATS_RETRY) };
  return value;
}

function decodeXml(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 10)),
    )
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function readTag(xml: string, tag: string) {
  const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = xml.match(new RegExp(`<${escapedTag}[^>]*>([\\s\\S]*?)<\\/${escapedTag}>`));
  return match?.[1] ? decodeXml(match[1].trim()) : "";
}

function parseFeed(xml: string, channel: Channel): Video[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => {
    const thumbnail = entry.match(/<media:thumbnail[^>]*url="([^"]+)"/)?.[1];
    const id = readTag(entry, "yt:videoId");
    return {
      id,
      title: readTag(entry, "title"),
      description: readTag(entry, "media:description"),
      publishedAt: readTag(entry, "published"),
      thumbnail: thumbnail ? decodeXml(thumbnail) : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      channelId: channel.id,
      channelName: channel.name,
    };
  }).filter((video) => video.id && video.title);
}

// YouTube's public feeds fail intermittently, so retry before giving up;
// otherwise one bad response leaves the channel empty until the next revalidation.
const FEED_ATTEMPTS = 3;

async function fetchFeed(channel: Channel): Promise<ChannelFeed> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= FEED_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(
        `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channel.id)}`,
        { next: { revalidate: 900 }, signal: AbortSignal.timeout(10_000) },
      );
      if (!response.ok) {
        throw new Error(`YouTube feed returned ${response.status} for ${channel.name}.`);
      }
      const xml = await response.text();
      const videos = parseFeed(xml, channel);
      if (!videos.length) {
        throw new Error(`YouTube feed for ${channel.name} contained no videos.`);
      }
      return { channel, videos: videos.slice(0, FEED_LIMIT), nextPageToken: null };
    } catch (error) {
      lastError = error;
      if (attempt < FEED_ATTEMPTS) await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
  }
  throw lastError;
}

async function fetchApiVideos(
  channel: Channel,
  pageToken?: string,
  maxResults = 12,
): Promise<ChannelFeed> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    return fetchFeed(channel);
  }

  const channelUrl = new URL(`${YOUTUBE_API}/channels`);
  channelUrl.search = new URLSearchParams({
    part: "contentDetails",
    id: channel.id,
    key,
  }).toString();
  const channelResponse = await fetch(channelUrl, { next: { revalidate: 900 } });
  if (!channelResponse.ok) {
    throw new Error(`YouTube API returned ${channelResponse.status} for ${channel.name}.`);
  }
  const channelData = await channelResponse.json();
  const uploadsId = channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploadsId) {
    return { channel, videos: [], nextPageToken: null };
  }

  const playlistUrl = new URL(`${YOUTUBE_API}/playlistItems`);
  playlistUrl.search = new URLSearchParams({
    part: "snippet",
    playlistId: uploadsId,
    maxResults: String(maxResults),
    key,
    ...(pageToken ? { pageToken } : {}),
  }).toString();
  const playlistResponse = await fetch(playlistUrl, { next: { revalidate: 900 } });
  if (!playlistResponse.ok) {
    throw new Error(`YouTube API returned ${playlistResponse.status} for ${channel.name}.`);
  }
  const playlist = await playlistResponse.json();
  const videos: Video[] = (playlist.items ?? []).flatMap(
    (item: {
      snippet?: {
        title?: string;
        description?: string;
        publishedAt?: string;
        resourceId?: { videoId?: string };
        thumbnails?: { high?: { url?: string }; medium?: { url?: string } };
      };
    }) => {
      const snippet = item.snippet;
      const id = snippet?.resourceId?.videoId;
      if (!id || !snippet) return [];
      return [{
        id,
        title: snippet.title ?? "Untitled video",
        description: snippet.description ?? "",
        publishedAt: snippet.publishedAt ?? "",
        thumbnail:
          snippet.thumbnails?.high?.url ??
          snippet.thumbnails?.medium?.url ??
          `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        channelId: channel.id,
        channelName: channel.name,
      }];
    },
  );

  return {
    channel,
    videos,
    nextPageToken: playlist.nextPageToken ?? null,
  };
}

export async function getRecentFeeds(): Promise<ChannelFeed[]> {
  return Promise.all(channels.map(async (channel) => {
    try {
      return process.env.YOUTUBE_API_KEY
        ? await fetchApiVideos(channel, undefined, FEED_LIMIT)
        : await fetchFeed(channel);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      console.error(`Could not load the ${channel.name} YouTube feed: ${message}`);
      return {
        channel,
        videos: [],
        nextPageToken: null,
        error: "This channel’s videos could not be loaded right now. Please try again shortly.",
      };
    }
  }));
}

export async function getChannelPage(
  channel: Channel,
  pageToken?: string,
): Promise<ChannelFeed> {
  return fetchApiVideos(channel, pageToken);
}

export function videosFromFeeds(feeds: ChannelFeed[]) {
  return feeds.flatMap((feed) => feed.videos).sort(
    (first, second) =>
      new Date(second.publishedAt).getTime() - new Date(first.publishedAt).getTime(),
  );
}
