# CLAUDE.md

The website for **Sprig**. The app is `../sprig`. Vite, React and vite-react-ssg, plain CSS in `src/index.css`.

## The design

A windowsill photo with a button on each plant; tapping waters it (drops, tick, caption). Positions are percentages in `PLANTS`, separate for the day and night pictures: re-check them if a picture changes.

Light and dark follow the system until the visitor presses ◐ (stored as `theme` in `localStorage`; a
script in `index.html` applies it before the first paint). Fonts: Fraunces and DM Sans.

The pictures in `public/photos/` are AI-generated (`../sprig/art/photos.sh`), not photographs: never
present them as real photos or app screenshots.

## Commands

```bash
source ~/.nvm/nvm.sh && npm ci && npm run build   # the only gate
```

## Rules

- Calm, very little copy.
- Never write a root-relative `/…` path; pages one directory down use `asset(path, depth)`.
- A new page needs an entry in `routes.jsx` twice: `routes` and `PAGES`.
- `src/pages/Privacy.jsx` mirrors `../sprig/PRIVACY.md`. Change both together.
- Colours in `src/index.css` match the app's `ui/theme/Palette.kt`.

## What is placeholder

The price ($2.99), the copy, the icon, and the terms (an unreviewed draft). The Play link 404s until the
app is listed. There are no app screenshots yet.

## Publishing (not done)

The repo is `Forge-Tech-Code/sprig-web` on GitHub, and it is **public**. Commit messages carry no
`Co-Authored-By` or session trailers. No domain and no deploy workflow yet. When a domain is chosen:
copy `deploy.yml` from `booknook-dot-lol`, add `public/CNAME`, a sitemap and `404.html`, set `site.url`,
and add an Open Graph image.
