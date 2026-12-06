# The Selfish Brain? — website starter

A first-draft interactive research website for a Rutgers College Writing project.

## Requirements (free)
- Node.js LTS: https://nodejs.org/
- Visual Studio Code: https://code.visualstudio.com/

## Run on your Mac
1. Unzip the downloaded folder.
2. Open the folder `selfish-brain-starter` in VS Code (File → Open Folder).
3. Open VS Code's Terminal → New Terminal.
4. Type `npm install` and press Return. Wait until it finishes.
5. Type `npm run dev` and press Return.
6. Open the localhost URL printed in the terminal (usually http://localhost:5173).
7. To stop the server, press Control+C in the terminal.

## Editing
- `src/main.jsx`: site text, research sections, links, and 3D illustrative brain.
- `src/style.css`: colors, fonts, spacing, layout.
- `index.html`: page title and metadata.

## Important academic notes
- Current text is a *scaffold*, not a finished 1,200-word research composition.
- The 3D object is a stylized, non-anatomical illustration. Do not label it as a scientifically accurate brain model.
- Read and verify each full article before adding findings or quotations. Verify all bibliography details and model licenses.
- The current 3D model uses React Three Fiber; rotate with a drag and zoom with a scroll/pinch.
- The illustrative highlight button changes model color only; it does not highlight a specific brain region.
- The fonts load from Google Fonts when online; the app otherwise uses fallback fonts.

## Build for hosting
Run `npm run build` to create a `dist` folder. You can deploy the project to a free personal Vercel Hobby site later.
