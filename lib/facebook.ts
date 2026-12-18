import "server-only";

// Graph API versions stay available for about two years; bump this when Meta retires it.
const GRAPH_API = "https://graph.facebook.com/v24.0";

export type FacebookPost = {
  id: string;
  message: string;
  publishedAt: string;
  url: string;
  image: string | null;
};

type GraphPost = {
  id?: string;
  message?: string;
  created_time?: string;
  permalink_url?: string;
  full_picture?: string;
};

// Graph API dates end in "+0000", which not every Date parser accepts.
function toIsoDate(value: string) {
  return value.replace(/([+-]\d{2})(\d{2})$/, "$1:$2");
}

// Returns null when no token is configured or the request fails, so the page
// can fall back to the Facebook Page Plugin embed.
export async function getFacebookPosts(limit = 6): Promise<FacebookPost[] | null> {
  const token = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!token) return null;

  try {
    const url = new URL(`${GRAPH_API}/me/posts`);
    url.search = new URLSearchParams({
      fields: "id,message,created_time,permalink_url,full_picture",
      limit: String(limit),
    }).toString();
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      throw new Error(`Facebook Graph API returned ${response.status}.`);
    }

    const data: { data?: GraphPost[] } = await response.json();
    return (data.data ?? []).flatMap((post) => {
      if (!post.id || !post.permalink_url || !(post.message || post.full_picture)) return [];
      return [{
        id: post.id,
        message: post.message ?? "",
        publishedAt: toIsoDate(post.created_time ?? ""),
        url: post.permalink_url,
        image: post.full_picture ?? null,
      }];
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`Could not load Facebook posts: ${message}`);
    return null;
  }
}
