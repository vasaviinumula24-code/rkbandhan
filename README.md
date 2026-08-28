# Raksha Bandhan message for Yaswanth

A 5-page React site from an elder sister to Yaswanth. No custom backend.

## Local preview

```bash
npm install
npm run dev
```

## Put on GitHub (include the video)

Push **this folder** (`FOSS`) as the repository root. Include `public/wahtup.mp4`. Do **not** upload `node_modules`.

If Vercel shows its own **404: NOT_FOUND** page, GitHub likely does not have these files yet, or Vercel Root Directory is set to a folder that does not exist. Push this whole folder first, then redeploy.

```bash
git add .
git commit -m "Add Raksha Bandhan site"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

## Deploy on Vercel (to get a URL)

1. Import that GitHub repo at [vercel.com](https://vercel.com).
2. **Root Directory:** leave empty (this project lives at the repo root, not in a subfolder).
3. **Framework:** Vite.
4. **Build command:** `npm run build`.
5. **Output directory:** `dist`.
6. Deploy, then send Yaswanth the URL.

If you still see Vercel’s 404, open the project → **Settings** → **General**, check those four fields, then **Deployments** → **Redeploy**.

## Personalize

Edit `src/config.js` for names, the first message, and the questions.

The memory video is `public/wahtup.mp4` (page 2 plays `/wahtup.mp4` after the date check).
