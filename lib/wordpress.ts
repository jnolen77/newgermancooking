const WP_BASE = "https://www.newgermancooking.com/wp-json/wp/v2";

function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };
  if (process.env.WP_API_KEY) {
    headers["X-API-KEY"] = process.env.WP_API_KEY;
  }
  return headers;
}

// ---------- Types ----------

export interface WPPost {
  id: number;
  date: string;
  slug: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text: string;
      media_details?: {
        sizes?: {
          medium_large?: { source_url: string };
          large?: { source_url: string };
          full?: { source_url: string };
        };
      };
    }>;
  };
}

export interface WPRMRecipe {
  id: number;
  slug: string;
  link: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  recipe: {
    id: number;
    slug: string;
    post_status: string;
    name: string;
    summary: string;
    image_id: number;
    image_url: string;
    prep_time: string;
    cook_time: string;
    total_time: string;
    servings: string;
    servings_unit: string;
    rating: {
      count: number;
      total: number;
      average: number;
    };
  };
}

export interface NormalizedRecipe {
  id: number;
  slug: string;
  title: string;
  summary: string;
  imageUrl: string;
  prepTime: number;
  cookTime: number;
  totalTime: number;
  servings: string;
  servingsUnit: string;
  rating: number;
  ratingCount: number;
  source: "wprm" | "post";
}

// ---------- Helpers ----------

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#8211;/g, "\u2013")
    .replace(/&#8217;/g, "\u2019")
    .replace(/&nbsp;/g, " ")
    .replace(/&#\d+;/g, "")
    .trim();
}

export function formatTime(minutes: number): string {
  if (!minutes || minutes <= 0) return "";
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hrs} hr ${mins} min` : `${hrs} hr`;
}

/** Extract the post slug from a full WP link like "https://www.newgermancooking.com/german-beef-broth/" */
function slugFromLink(link: string): string {
  try {
    const url = new URL(link);
    const parts = url.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || "";
  } catch {
    return "";
  }
}

// ---------- Fetch functions ----------

export async function fetchWPRMRecipes(perPage = 20): Promise<WPRMRecipe[]> {
  try {
    const url = `${WP_BASE}/wprm_recipe?per_page=${perPage}`;
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchPosts(perPage = 20): Promise<WPPost[]> {
  try {
    const url = `${WP_BASE}/posts?per_page=${perPage}&_embed`;
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchPostBySlug(slug: string): Promise<WPPost | null> {
  try {
    const url = `${WP_BASE}/posts?slug=${encodeURIComponent(slug)}&_embed`;
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data: WPPost[] = await res.json();
    return data.length > 0 ? data[0] : null;
  } catch {
    return null;
  }
}

export async function fetchRecipeBySlug(
  slug: string,
): Promise<WPRMRecipe | null> {
  try {
    const url = `${WP_BASE}/wprm_recipe?slug=${encodeURIComponent(slug)}`;
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data: WPRMRecipe[] = await res.json();
    return data.length > 0 ? data[0] : null;
  } catch {
    return null;
  }
}

export async function fetchMediaById(id: number): Promise<string> {
  if (!id) return "";
  try {
    const url = `${WP_BASE}/media/${id}`;
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return "";
    const data = await res.json();
    return (
      data?.media_details?.sizes?.large?.source_url ??
      data?.media_details?.sizes?.medium_large?.source_url ??
      data?.source_url ??
      ""
    );
  } catch {
    return "";
  }
}

// ---------- Normalize ----------

function getPostImageUrl(post: WPPost): string {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  return (
    media?.media_details?.sizes?.large?.source_url ??
    media?.media_details?.sizes?.medium_large?.source_url ??
    media?.source_url ??
    ""
  );
}

const FALLBACK_IMAGE = "/images/hero-schnitzel.jpg";

/**
 * Build a map of postSlug -> imageUrl from the posts we already fetched.
 * WPRM recipe `link` points to the parent post URL, so we can match them.
 */
function buildPostImageMap(posts: WPPost[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const p of posts) {
    const imgUrl = getPostImageUrl(p);
    if (imgUrl) {
      map.set(p.slug, imgUrl);
    }
  }
  return map;
}

function normalizeWPRMRecipe(
  r: WPRMRecipe,
  postImageMap: Map<string, string>,
): NormalizedRecipe {
  // The WPRM link points to the parent post, so extract the post slug from it
  const postSlug = slugFromLink(r.link);

  // For images: prefer WPRM image_url, then look up the parent post image, then fallback
  let imageUrl = r.recipe?.image_url || "";
  if (!imageUrl && postSlug) {
    imageUrl = postImageMap.get(postSlug) || "";
  }
  if (!imageUrl) {
    imageUrl = FALLBACK_IMAGE;
  }

  return {
    id: r.id,
    slug: postSlug || r.slug,
    title: stripHtml(r.recipe?.name ?? r.title.rendered),
    summary: stripHtml(r.recipe?.summary ?? ""),
    imageUrl,
    prepTime: parseInt(r.recipe?.prep_time) || 0,
    cookTime: parseInt(r.recipe?.cook_time) || 0,
    totalTime: parseInt(r.recipe?.total_time) || 0,
    servings: r.recipe?.servings ?? "",
    servingsUnit: r.recipe?.servings_unit ?? "",
    rating: Number(r.recipe?.rating?.average) || 0,
    ratingCount: Number(r.recipe?.rating?.count) || 0,
    source: "wprm",
  };
}

function normalizePost(p: WPPost): NormalizedRecipe {
  const imageUrl = getPostImageUrl(p) || FALLBACK_IMAGE;
  return {
    id: p.id,
    slug: p.slug,
    title: stripHtml(p.title.rendered),
    summary: stripHtml(p.excerpt.rendered),
    imageUrl,
    prepTime: 0,
    cookTime: 0,
    totalTime: 0,
    servings: "",
    servingsUnit: "",
    rating: 0,
    ratingCount: 0,
    source: "post",
  };
}

// ---------- Main fetch: Popular recipes ----------

export async function getPopularRecipes(
  count = 8,
): Promise<NormalizedRecipe[]> {
  const [wprmRecipes, posts] = await Promise.all([
    fetchWPRMRecipes(count * 2),
    fetchPosts(count * 2),
  ]);

  const postImageMap = buildPostImageMap(posts);
  const normalizedWprm = wprmRecipes.map((r) =>
    normalizeWPRMRecipe(r, postImageMap),
  );
  const normalizedPosts = posts.map(normalizePost);

  // Check if any WPRM recipes have ratings
  const withRatings = normalizedWprm.filter((r) => r.ratingCount > 0);

  if (withRatings.length >= count) {
    return withRatings
      .sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount)
      .slice(0, count);
  }

  // If not enough rated recipes, combine rated first + unrated WPRM + latest posts
  const unrated = normalizedWprm.filter((r) => r.ratingCount === 0);
  const combined = [...withRatings, ...unrated, ...normalizedPosts];

  // De-duplicate by slug
  const seen = new Set<string>();
  const unique: NormalizedRecipe[] = [];
  for (const r of combined) {
    if (!seen.has(r.slug)) {
      seen.add(r.slug);
      unique.push(r);
    }
  }

  return unique.slice(0, count);
}
