// Reads the Substack feed. Shared by the site build and the posts function.
const FEED = "https://zaceckstein.substack.com/feed";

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

export function parseFeed(xml) {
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

// Fetches the feed and returns posts, newest first. Throws if Substack can't be
// reached or sends back something that isn't a feed.
export async function fetchPosts() {
  const res = await fetch(FEED, {
    headers: { Accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.8" },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const posts = parseFeed(await res.text());
  if (!posts.length) throw new Error("empty feed");
  return posts;
}
