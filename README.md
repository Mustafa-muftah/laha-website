# Laha Clinic website

Static site: no server code and no database.

- Edit `src/page.html` (and `src/hero3d.js` for the 3D logo), then run `cd src && npm i && npm run build`. That rewrites `index.html` and `js/`.
- Photos are in `img/`, videos in `video/`.
- The trial is hidden from Google. At launch, remove the `robots` meta tag in `src/page.html` (then rebuild) and the `X-Robots-Tag` header in `vercel.json`.
