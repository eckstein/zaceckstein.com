// Pulls recent posts from Substack when the site builds.
// If the feed can't be reached, falls back to the last saved copy.
import { readFile } from "node:fs/promises";

const FEED = "https://zaceckstein.substack.com/feed";
const CACHE = new URL("../_lib/writing-cache.json", import.meta.url);

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, n) => entities[n])
    .trim();
const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : "";
};

function parseFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    const title = tag(item, "title");
    return {
      title,
      subtitle: tag(item, "description"),
      url: tag(item, "link"),
      date: new Date(tag(item, "pubDate")).toISOString(),
      kind: /^The Sunday Lookout/i.test(title) ? "episode" : "essay",
    };
  });
}

export default async function () {
  let posts;
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    posts = parseFeed(await res.text());
    if (!posts.length) throw new Error("empty feed");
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
