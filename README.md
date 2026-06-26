# Council Collect by JUNK

Static Next.js app for reporting dumped rubbish and tracking council cleanup response.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Build locally

```powershell
npm run build
npm run preview
```

The static site is generated in `out/`.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. In the GitHub repo, go to **Settings > Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` or `master`, or run the **Deploy to GitHub Pages** workflow manually.

The build automatically sets the correct GitHub Pages base path from the repository name.
