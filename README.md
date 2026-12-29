# Ajun Nath T P — Engineering portfolio

Static portfolio for GitHub Pages. No framework or build step is required; the website is served directly from the repository root.

- `index.html`: homepage, filterable project cards, capability summary, career timeline and contact.
- `projects/`: nine individual engineering case studies.
- `style.css`: responsive visual system, light/dark mode and accessibility styling.
- `script.js`: mobile navigation, category filters, theme persistence, DCIR calculation, CAN identifier decoding and image zoom.
- `assets/`: original project media and current resume.

## Run locally

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Update the relevant HTML page and linked project card when adding or revising a project. The interactive tools use illustrative inputs and do not read real equipment data. Project statuses should be updated only after verification. The previously missing project media were recovered from the September 2026 repository history; the current resume is retained.

## Deploy

Review the redesign branch and merge into the GitHub Pages publishing branch when ready. The site uses relative links and does not require a server-side runtime.
