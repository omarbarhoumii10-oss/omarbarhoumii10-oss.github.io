# Omar Barhoumi – Portfolio

My personal portfolio: projects, skills and contact. Plain HTML, CSS and JavaScript, with no framework and no build step.

- Light and dark themes, the choice is saved in the browser
- Responsive from 320 px phones to large desktops
- Respects the reduced motion setting

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Structure

```
index.html                    home page
projects/                     one page per project
css/style.css                 themes, layout, responsive rules
css/project.css               project pages
js/main.js                    theme switch, mobile menu, active link
js/project.js                 demo button and screenshot viewer
assets/                       photo, icons, font
assets/projects/              videos and screenshots of each project
.github/workflows/deploy.yml  GitHub Pages deployment
```

## Deploy

In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**. Every push to `main` then publishes the site.

## Credits

[Inter](https://rsms.me/inter/) font (SIL Open Font License), technology logos from [Devicon](https://devicon.dev) (MIT). Logos belong to their respective owners.
