# Oyin Portfolio (React + Vite)

## Run it
```bash
npm install
npm run dev        # opens at http://localhost:5173
```

## Change the content
Everything (text, projects, skills, contact details) lives in `src/data.js`.
Replace anything in [square brackets] with the real details.

## Change the colors
The palette is at the top of `src/styles.css` (`:root { ... }`).

## Put it online
```bash
npm run build      # creates the /dist folder
```
Upload `/dist` to Netlify (drag and drop), or connect the repo to Vercel / GitHub Pages.

## Motion & 3D
- `components/NetworkScene.jsx` is the 3D hero (three.js). Colors are the `BLUE` / `BROWN` constants at the top.
- `components/Reveal.jsx` swings sections into view on scroll.
- `ProjectCard.jsx` tilts toward the cursor. `Marquee.jsx` is the tilted band under the hero.
- All motion switches off for visitors who have "reduce motion" turned on.

## Structure
```
src/
  main.jsx            entry point
  App.jsx             assembles the page
  data.js             all content
  styles.css          all styling
  hooks/useActiveSection.js   highlights the nav link for the section in view
  components/         Nav, Hero, Experience, Projects, ProjectCard, Skills, Footer
```
