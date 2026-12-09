# Siyuan Wang — portfolio

Personal portfolio site, built with React and Vite and deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173, shows notes where content is still missing
npm run build    # the production site in dist/
```

## Adding a photo

1. Put the file in `public/images/`, e.g. `public/images/me.jpg`.
2. In `src/content.js`, find the empty slot (search for `src: ''`) and set `src: '/images/me.jpg'` and a short `alt` describing the photo.
3. Before submitting, set `SHOW_PHOTO_SLOTS = false` at the top of `src/content.js` so any slot still empty disappears.

## Where things are

- `src/content.js`: every word on the site. Edit this file to change text, links, projects, and writing.
- `src/pages/`: one file per page (home, project pages, writing pages, More Work, Skills, Story).
- `src/components/`: pieces shared across pages (header, menu, footer, scrolling strip).
- `src/index.css`: colors, fonts, and layout. The two themes (Work = day, Story = night) are at the top.
- `vercel.json`: sends every address to the app, so links like `/work/pathways` work on refresh.

Built with help from Claude Code.
