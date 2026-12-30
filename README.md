# Button Box

A cozy iPhone puzzle game about buttons and cross stitch, built as a web app you add to the Home Screen.

**Play it:** open https://trevors.github.io/button-box/ in Safari on an iPhone, then Share > Add to Home Screen. After the first visit it works offline, and progress is kept on that phone.

**Every push to `main` goes live.** `.github/workflows/pages.yml` builds `dist/` and puts it on GitHub Pages. This needs Settings > Pages > Source set to **GitHub Actions**. Phones pick up a new version the second time the app is opened.

**Run it here:** `python3 -m http.server` in this folder, then open localhost:8000.

- `index.html`, `css/`, `js/`: the source. No framework, no build step needed to run it.
- `js/engine.js`: the rules, with no drawing. This is the part to port for a native app.
- `js/levels.js`: the 48 pictures' twists, trays and targets. `js/pics.js`: the pictures.
- `js/light.js`: the light that carves every button. `js/hello.js`: the first launch.
- `python3 tools/build.py`: rebuilds `dist/` with icon, launch screens and offline support.
- `python3 tools/tune.py`: re-measures gold and silver after a rule or level change.
