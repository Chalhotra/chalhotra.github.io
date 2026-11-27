# Soumil Malhotra — portfolio

A minimalist, static Next.js portfolio using the existing Pages Router, React, and plain CSS. No framework migration or runtime service dependencies were introduced.

## Local development

Use the existing installed dependencies, or install with the repository’s chosen package manager. The existing GitHub Pages workflow selects Yarn when `yarn.lock` exists. Keep the two lockfiles consistent when deliberately changing dependencies.

```sh
npm run dev
```

## Production verification

```sh
npm run build
node scripts/check-export.mjs
```

The build generates `out/` for the existing GitHub Pages workflow. Serve the production build locally with `npm start` (port 3000; override with `PORT`). The dependency-free preview server includes proper asset types and the custom 404. No hosting workflow, domain, or DNS settings were changed. No standalone ESLint, TypeScript, or test suite was configured in the original JavaScript repository; Next’s build performs compilation and its available checks. `check-export.mjs` checks internal URLs/assets, per-page metadata, sitemap routes, the unpublished sample blog, and resume byte integrity.

## Content and routes

- `/`: compact introduction, selected projects, research, exploration, about, and contact.
- `/projects/`: all projects in editorial priority order.
- `/projects/[slug]/`: preserved detail pages for all seven projects, currently unlinked and excluded from the sitemap. Project cards use repository URLs from `data/projects.mjs`; replace the `https://github.com/` placeholders there.
- `/research/`: publication, methods, paper links, and expandable BibTeX.
- `/about/`: background, skills, interests, open source, and resume download.
- Custom 404 page. Resume: `/resume/soumil-malhotra.pdf`.

Edit `data/site.mjs` for identity, social links, resume path, skill groups, and exploration topics. When intentionally replacing the resume PDF, update its integrity digest in `scripts/check-export.mjs`. Edit `data/projects.mjs` to add or update projects. Each project has a unique slug, tier (`flagship`, `featured`, `standard`, `additional`), short summary, tags, optional repository/links, and content sections. The common detail layout supports prose, contribution lists, an optional workflow, development note, and a real image. Slugs generate routes automatically.

Add publications to `data/publications.mjs`; the research page renders every entry, and the homepage highlights the first. Keep role and author order accurate. Add a real screenshot to `public/projects/` and the project’s `image` object with source path, alt text, intrinsic dimensions, and caption.

The build automatically regenerates static SEO assets. To regenerate them separately:

```sh
node scripts/generate-site-assets.mjs
npm run build
node scripts/check-export.mjs
```

This helper uses Sharp, already present through Next.js, to create the social PNG and icons; it also generates the sitemap from project data. `public/images/omega.svg` and the original assets are preserved. JetBrains Mono is hosted locally with its SIL Open Font License.

## Theme and accessibility

Dark is the default, regardless of system preference. The toggle stores an explicit preference; a small head script applies it before paint. The toggle also works if browser storage is blocked. Semantic landmarks, skip navigation, active-page indicators, visible keyboard focus, and reduced-motion overrides are included. Navigation remains fully visible on mobile.

## Reintroducing a blog

Original Markdown remains in `posts/`, and parsing utilities remain in `lib/posts.js`. The current blog and post routes return 404 to avoid publishing starter content. To launch:

1. Replace the samples with original Markdown articles using the existing frontmatter format.
2. In `pages/blog.js`, use `getSortedPostsData()` for the listing.
3. In `pages/posts/[id].js`, use `getAllPostIds()` in `getStaticPaths()` and `getPostData()` in `getStaticProps()`; render the title, date, and sanitized article HTML within `Layout`.
4. Add Blog to the shared navigation, add the routes to the sitemap generator, and update the archived-blog assertions in `check-export.mjs`.

See [CONTENT.md](CONTENT.md) for source evidence, missing repository links, and asset notes.
