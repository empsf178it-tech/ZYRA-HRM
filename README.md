# ZYRA Marketing & Sales Website

Standalone static website for selling **ZYRA HRMS** (`People. Work. Growth.`).

## Folder Structure
- `index.html` — Main SaaS landing page (Hero, Role Portals, 14 Modules, Comparison, Pricing, FAQ, Demo Booking)
- `css/styles.css` — Responsive styles matching ZYRA's official Charcoal Black, Warm Orange, and Soft White theme
- `js/config.js` — Central configuration for your live app login URL and WhatsApp sales number
- `js/main.js` — Interactive portal tabs, pricing toggle, FAQ accordion, and demo request handler
- `assets/ZYRA-mark.svg` — Official ZYRA logo mark

## Before Going Live
Edit `js/config.js`:
1. Set `appLoginUrl` to your deployed ZYRA HRMS login URL (e.g., `https://app.yourdomain.com/auth/login.html`).
2. Set `whatsappNumber` to your sales WhatsApp number (with country code, no `+` or spaces).

## Preview Locally
Run any static server inside this folder:
```powershell
python -m http.server 5501
```
Then open `http://127.0.0.1:5501`.

## Free Deployment Options
Upload this folder directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** — no build step required.
