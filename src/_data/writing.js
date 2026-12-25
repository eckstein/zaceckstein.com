// Pulls recent posts from Substack when the site builds.
// If the feed can't be reached, falls back to the last saved copy.
// Between builds, src/assets/js/posts.js keeps the lists current in the browser.
import { readFile } from "node:fs/promises";
import { fetchPosts } from "../_lib/feed.js";

const CACHE = new URL("../_lib/writing-cache.json", import.meta.url);

export default async function () {
  let posts;
  try {
    posts = await fetchPosts();
  } catch (err) {
    console.warn(`[writing] Using saved posts (${err.message})`);
    posts = JSON.parse(await readFile(CACHE, "utf8"));
  }
  return {
    posts,
    essays: posts.filter((p) => p.kind === "essay"),
    episodes: posts.filter((p) => p.kind === "episode"),
  };
}
