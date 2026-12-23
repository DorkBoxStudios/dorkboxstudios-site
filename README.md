# DorkBox Studios — Portfolio & Technical Resume (`dorkboxstudios.com`)

Static, zero-dependency portfolio and technical resume website for **Scott Bush (`WhoisOP`) / DorkBox Studios**, built for **$0/month hosting on GitHub Pages** with your existing Namecheap domain (`dorkboxstudios.com`).

## What's Inside
- `index.html`, `styles.css`, `script.js` — Responsive single-page portfolio & print-ready PDF resume following `Brand-Guide.md` (`#E41930` Crimson Red, `#101013` Jet Black, `#19191E` Charcoal, `Montserrat` + `Inter` + `JetBrains Mono`).
- `CNAME` — Pre-configured for `dorkboxstudios.com`.
- `.nojekyll` — Tells GitHub Pages to serve static assets directly with zero build step.
- `assets/` — WebP-optimized showcase imagery (~2 MB total across 30+ images) plus web-streamable H.264 `+faststart` trailers for *Winged Roblox Racers* and *Toy Snatchers* (~19 MB combined).

## Configured Links (`script.js`)
Live links are configured in `SITE_CONFIG` at the top of `script.js` (add GitHub, LinkedIn, Discord, etc. anytime):
```js
const SITE_CONFIG = {
  hevygotchiLiveUrl: 'https://hevygotchi.onrender.com',
  connectLinks: [
    { label: 'dorkboxstudios@gmail.com', url: 'mailto:dorkboxstudios@gmail.com' }
  ]
};
```

## Deploy for $0/month on GitHub Pages

1. **Create a public GitHub repository** (e.g. `dorkboxstudios-site`).
2. **Push this folder to GitHub:**
   ```powershell
   cd C:\Users\Scott\.gemini\antigravity\scratch\dorkbloxstudios-site
   git init
   git branch -M main
   git add .
   git commit -m "Initial DorkBox Studios portfolio site"
   git remote add origin https://github.com/<YOUR-USERNAME>/dorkboxstudios-site.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Go to **Repo → Settings → Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select **Branch: `main`**, folder **`/ (root)`**, and click **Save**.
   - Because `CNAME` is already included, GitHub will auto-detect `dorkboxstudios.com`.

## Connect `dorkboxstudios.com` in Namecheap

In Namecheap, open **Domain List → Manage (`dorkboxstudios.com`) → Advanced DNS** and set:

| Type | Host | Value | TTL |
| :--- | :--- | :--- | :--- |
| `A Record` | `@` | `185.199.108.153` | Automatic |
| `A Record` | `@` | `185.199.109.153` | Automatic |
| `A Record` | `@` | `185.199.110.153` | Automatic |
| `A Record` | `@` | `185.199.111.153` | Automatic |
| `CNAME Record` | `www` | `<YOUR-USERNAME>.github.io.` | Automatic |

Remove any old Namecheap parking/redirect records on `@` or `www`. Wait ~5–15 minutes for DNS propagation, then return to **GitHub → Settings → Pages** and check **Enforce HTTPS** (free SSL certificate).

## Preview Locally Anytime
```powershell
cd C:\Users\Scott\.gemini\antigravity\scratch\dorkbloxstudios-site
py -m http.server 8777
```
Then open `http://localhost:8777`.
