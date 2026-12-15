# Mariam for Business — Portfolio

React (Vite) + Node (Express). Design ported 1:1 from the Claude design canvas.

```
client/   React app: Home (hero, projects, works, contact) and /about (CV, skills)
server/   Express: GET /api/content (all portfolio copy), serves client/dist in production
```

## Run

```
npm install
npm run dev        # API on :4100, React on :5173 (proxies /api)
```

Production: `npm run build && npm start` → http://localhost:4100

## Deploy on Vercel

`vercel.json` is set up: Vercel runs `npm run build`, serves `client/dist`, and `api/content.js`
runs as a serverless function for `/api/content`. Import the GitHub repo in Vercel and deploy;
no settings or environment variables are needed.

## Edit content

All text, projects, jobs and skills live in `server/src/content.js`.
Screenshots: `client/public/images/`.

## 3D portrait

The hero loads `client/public/portrait-points.json` (`{ n, xyz, b }`): the design's original
point cloud (58 380 points, sha256 `e8b40846…`), copied 1:1 from the Claude design canvas.

To build a new one from a portrait photo on a white background instead:

```
npm i -D sharp
node tools/make-points.mjs photo.webp client/public/portrait-points.json
node tools/render.mjs client/public/portrait-points.json preview.png   # 3-angle preview
```

Face/head positions in `tools/make-points.mjs` (`FACE`, `HEAD`, `NOSE`) are in the photo's pixels;
adjust them for a different photo.
