# The Matter Forge — refreshed website

A responsive, static two-page website refresh for The Matter Forge.

## Files
- `index.html` — homepage
- `projects.html` — project archive and reusable project-card templates
- `style.css` — complete site styling and responsive layouts
- `script.js` — accessible mobile navigation toggle
- `images/` — existing Matter Forge brand and social assets

## Project images are always square
Every project tile uses `.project-image` with `aspect-ratio: 1 / 1`. The image itself is absolutely positioned inside that square and uses `object-fit: cover`, so wide or tall source photos are cropped to a square instead of changing the tile dimensions. No responsive breakpoint overrides the image height or aspect ratio.

To add a project, duplicate one complete `<article class="project-card">` in `projects.html`, then update the image path and alt text, project number, category, status, title, summary, details, tags, and destination link. Use a descriptive image alt text. A source image does not have to be square; it will be cropped to fit the square tile.

## Local preview
Open `index.html` in a browser. Keep the `images` folder alongside the HTML files and keep `style.css` and `script.js` in the same directory.

## Publish
Upload the contents of this folder to the existing static-site host, preserving the `images/` directory and file paths. The `CNAME` file is retained from the existing site package.


## Add project photos
See **ADD-YOUR-PHOTOS.md**. Replace the numbered JPG files inside `images/projects/<PROJECT NAME>/` — no HTML or JavaScript editing required.
