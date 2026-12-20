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
- `src/_data/writing.js`: pulls recent posts from the Substack feed each time the site builds, and falls back to `src/_lib/writing-cache.json` if the feed is unreachable
- `src/_data/site.json`: navigation and site-wide text
- `src/assets/`: styles and images
- `src/sitemap.njk`, `src/robots.njk`: generate `sitemap.xml` and `robots.txt`

Netlify builds every pull request as a deploy preview and publishes `main` to production.

The Writing page only refreshes when the site rebuilds.
