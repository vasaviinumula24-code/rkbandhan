# Raksha Bandhan message

A 5-page React site for an elder sister to send her brother on Raksha Bandhan. No custom backend.

## Local preview

```bash
npm install
npm run dev
```

## Put on GitHub (include the video)

Push **this folder** (`FOSS`) as the repository root. Include `public/wahtup.mp4` so the video works after deploy. Do **not** upload `node_modules` (it is listed in `.gitignore`).

On GitHub: **New repository** → create it empty → in this folder:

```bash
git add .
git commit -m "Add Raksha Bandhan site"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

## Deploy on Vercel (to get a URL)

1. Import that GitHub repo at [vercel.com](https://vercel.com).
2. Framework: **Vite**. Build: `npm run build`. Output: `dist`.
3. Deploy. Send your brother the URL.

## Personalize

Edit `src/config.js` for names, the first message, and the questions.

The memory video is `public/wahtup.mp4` (page 2 plays `/wahtup.mp4` after the date check).
