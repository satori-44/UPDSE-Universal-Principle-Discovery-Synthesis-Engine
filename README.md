<p align="center">
  <img src="https://raw.githubusercontent.com/satori-44/UPDSE-Universal-Principle-Discovery-Synthesis-Engine/main/.github/banner.jpg" alt="UPDSE-Universal-Principle-Discovery-Synthesis-Engine banner" width="100%" />
</p>

# satori — Project Atlas Portfolio

Interactive spatial portfolio for [@satori-44](https://github.com/satori-44), built with HTML, CSS, and GSAP 3D motion.

## Live Views
- **Aerial Project Atlas:** full-bleed course map with interactive pins for all original repos, drag-to-pan, scroll-to-zoom, GSAP camera fly-to, category filters, and HUD telemetry cards.
- **Projects Drawer:** card grid of original projects with custom banners and a **Locate on Map** jump-to view.
- **About & Stack:** profile portrait with 3D tilt, bio, links, and stack breakdown.

## Run Locally
Any static server works — no build step required:

```bash
python3 -m http.server 4173
# open http://localhost:4173
```

## Deploy
- **Vercel:** Import this GitHub repository on Vercel (Framework Preset: **Other**, no build command, output directory `/`) — `vercel.json` is already configured.
- **GitHub Pages:** Settings → Pages → deploy from `main` / root.
