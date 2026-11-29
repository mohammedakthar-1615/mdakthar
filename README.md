# Folio Editorial (React + Vite)

A light-theme, animated editorial portfolio.

## Run it

You need Node.js 18 or newer.

```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Make it yours

1. Open `src/data.js` and replace the sample text: name, headline, projects, skills, jobs, email, links.
2. Replace the hero illustration with your photo in `src/components/Hero.jsx`
   (look for the comment that starts with "Replace this illustration").
3. Project covers are small illustrations in `src/components/Covers.jsx`.
   To use real screenshots, put images in a `public/` folder and swap the `<Cover />`
   in `src/components/Work.jsx` for `<img src="/my-shot.jpg" alt="..." />`.
4. Colours and fonts are CSS variables at the top of `src/styles.css`
   (`--accent` is the teal; change it to restyle the whole site).

## Publish it

```bash
npm run build      # creates the dist/ folder
```

Upload `dist/` to Netlify, Vercel, GitHub Pages or any static host.

## Folder map

```
src/
  data.js            all your content
  hooks.js           scroll progress, count-up numbers, pointer parallax, magnetic buttons
  styles.css         design tokens, layout and animations
  App.jsx            page order
  components/        one file per section
```
