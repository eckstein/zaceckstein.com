# zaceckstein.com

Zac Eckstein's personal site. A static site built with [Eleventy](https://www.11ty.dev/) and hosted on Netlify.

## Working on it

```
npm install
npm run dev     # local preview at http://localhost:8080
npm run build   # writes the site to _site/
```

## Where things live

- `src/index.njk`, `about.njk`, `now.njk`, `contact.njk`: the main pages
- `src/projects/*.md`: one Markdown file per project. Front matter sets the title, verb (build, write, organize, wonder), category, status and link.
- `src/_lib/feed.js`: reads the Substack feed
- `src/_data/writing.js`: puts recent posts in the pages when the site builds, and falls back to `src/_lib/writing-cache.json` if the feed is unreachable
- `netlify/functions/posts.mjs` and `src/assets/js/posts.js`: keep those lists current between builds
- `src/_data/site.json`: navigation and site-wide text
- `src/assets/`: styles and images
- `src/sitemap.njk`, `src/robots.njk`: generate `sitemap.xml` and `robots.txt`

Netlify builds every pull request as a deploy preview and publishes `main` to production.

New Substack posts show up on their own within about 15 to 30 minutes, with no rebuild. Avoid scheduled rebuilds: each production deploy uses 15 of the Netlify Free plan's 300 monthly credits, and the site pauses when they run out.
