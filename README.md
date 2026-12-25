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
index.html                    page content
css/style.css                 themes, layout, responsive rules
js/main.js                    theme switch, mobile menu, active link
assets/                       photo, icons, font
.github/workflows/deploy.yml  GitHub Pages deployment
```

## Deploy

In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**. Every push to `main` then publishes the site.

## Credits

[Inter](https://rsms.me/inter/) font (SIL Open Font License), technology logos from [Devicon](https://devicon.dev) (MIT). Logos belong to their respective owners.
