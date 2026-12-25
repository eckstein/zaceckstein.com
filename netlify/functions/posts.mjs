// Serves the latest Substack posts as JSON at /api/posts, so new posts show up
// on the site without a rebuild. Netlify's CDN keeps each answer for 15 minutes.
import { fetchPosts } from "../../src/_lib/feed.js";

// Ignore query strings when caching, so ?utm_source=... reuses the same copy.
const VARY = "query=none";

export default async () => {
  try {
    return Response.json(await fetchPosts(), {
      headers: {
        "Cache-Control": "public, max-age=0, must-revalidate",
        "Netlify-CDN-Cache-Control": "public, durable, max-age=900, stale-while-revalidate=900",
        "Netlify-Vary": VARY,
      },
    });
  } catch (err) {
    console.error(`[posts] ${err.message}`);
    // The page keeps the posts it was built with.
    return Response.json({ error: "feed unavailable" }, {
      status: 502,
      headers: { "Cache-Control": "no-store", "Netlify-Vary": VARY },
    });
  }
};

export const config = { path: "/api/posts", method: "GET" };
