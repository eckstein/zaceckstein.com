// Swaps in the latest Substack posts. The page is built with a list already in
// it, so if this can't load, visitors still see the posts from the last build.
const niceDate = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles",
  });

const el = (name, className, text) => {
  const node = document.createElement(name);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

function row(post) {
  const li = el("li");
  const time = el("time", "meta", niceDate(post.date));
  time.dateTime = post.date.slice(0, 10);
  const link = el("a");
  link.href = post.url;
  link.append(el("span", "post-title", post.title), el("span", "post-sub", post.subtitle));
  li.append(time, link);
  return li;
}

try {
  const res = await fetch("/api/posts");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const posts = await res.json();

  for (const list of document.querySelectorAll("[data-posts]")) {
    const latest = posts
      .filter((p) => p.kind === list.dataset.posts)
      .slice(0, Number(list.dataset.limit) || undefined);
    if (latest.length) list.replaceChildren(...latest.map(row));
  }

  const essay = posts.find((p) => p.kind === "essay");
  for (const link of document.querySelectorAll("[data-latest-essay]")) {
    if (!essay) break;
    link.href = essay.url;
    link.textContent = essay.title;
  }
} catch (err) {
  console.warn("Showing saved posts:", err.message);
}
