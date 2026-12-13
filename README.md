# Project Taru — Pre-Launch Showcase & Lead Poll Template

A lightweight, zero-build-step **pre-launch showcase website** designed for **GoDaddy** hosting. Visitors can browse product photography, filter categories, inspect product previews, and submit a **Product Interest & Price Range Poll** — with **no buy or checkout buttons** active until launch day.

---

## Project Structure

```text
project_taru/
├── index.html              # Home page (Hero video, Collections, Objects, Editorial, Pre-Launch Poll)
├── shop.html               # Filterable & sortable pre-launch Collection Preview
├── product.html            # Object Preview Page (gallery, planned editions, specs, "Express Interest")
├── about.html              # Who We Are (Guidelines brand story, Mission, Promise, Studio Contact)
├── checkout.html           # Redirects visitors to the Pre-Launch Poll while ordering is closed
├── .htaccess               # GoDaddy cPanel Apache caching & compression rules
├── css/
│   ├── tokens.css          # Official Taru palette (#1E3326, #EEE8DA, #F5F1E8, #B08D57) & fonts
│   └── styles.css          # Core responsive layout, cards & Pre-Launch Poll modal/section
├── data/
│   ├── site-config.js      # Brand logos, hero video, guidelines copy & poll price tiers
│   └── products.js         # Object previews & Website Data/Website Images/ paths
├── js/
│   ├── store.js            # Pre-launch interest selection persistence
│   ├── poll-adapter.js     # <- WIRE LIVE FORM / SHEET / PHP ENDPOINT FOR POLL SUBMISSIONS
│   ├── checkout-adapter.js # Preserved adapter stub for future Razorpay / Stripe launch integration
│   └── ui.js               # Page controllers, search overlay, 3s Pre-Launch Poll popup
└── Website Data/
    ├── Taru-Brand-Kit/     # Official SVG/PNG logos, colours, fonts, social assets
    ├── Website Images/     # Studio & product photography
    └── Website Videos/     # Hero video (TARU.mp4)
```

---

## How to Customize Later

1. **Color Theme & Fonts:** Open `css/tokens.css` and adjust `--color-bg`, `--color-surface`, `--color-ink`, `--color-accent`, `--font-display`, and `--font-sans`.
2. **Logo, Copy & Price Range Poll Tiers:** Open `data/site-config.js` (`poll.priceRanges`, `hero`, `brand`, `contact`).
3. **Products & Images:** Open `data/products.js` to replace placeholder titles, descriptions, editions, and image paths.

---

## Collecting Poll Responses on GoDaddy

By default, `js/poll-adapter.js` stores responses in `localStorage` for immediate testing/preview. To collect live lead submissions from visitors:

- **Option A (Fastest):** Create a free Formspree or Google Apps Script webhook URL and paste it into `TaruPollAdapter.endpointUrl` in `js/poll-adapter.js`.
- **Option B (GoDaddy PHP):** Create `/api/submit-poll.php` in your GoDaddy `public_html/api/` folder to save JSON submissions to a database or email them, and set `TaruPollAdapter.endpointUrl = "/api/submit-poll.php"`.

---

## Deploying to GoDaddy

1. Log into **GoDaddy Hosting -> cPanel -> File Manager** (or FTP/SFTP).
2. Open `public_html/`.
3. Upload all project files and folders (`index.html`, `shop.html`, `product.html`, `about.html`, `checkout.html`, `.htaccess`, `css/`, `data/`, `js/`, and `Website Data/`).
4. Once SSL is active, uncomment the HTTPS redirect lines in `.htaccess`.

---

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
