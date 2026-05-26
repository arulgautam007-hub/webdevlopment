# Alex Rivera — Developer Portfolio

A clean, modern, fully responsive single-page developer portfolio built with pure **HTML**, **CSS**, and **JavaScript** — no frameworks, no build tools required.

---

## ✨ Features

- Dark theme with mint-green accent
- Smooth scroll-reveal animations (IntersectionObserver)
- Sticky navbar with active-link highlighting
- Mobile-first responsive design (flexbox + CSS Grid)
- Infinite marquee tech-strip
- Morphing avatar blob animation
- Floating hero badge
- Contact form via **Formspree** with client-side validation and AJAX submit (no page reload)
- Page-load progress bar
- Zero dependencies — just three files

---

## 📁 Folder Structure

```
portfolio/
├── index.html   ← markup & content
├── style.css    ← all styles, animations, responsive rules
├── script.js    ← interactions, form logic, scroll reveal
└── README.md    ← you are here
```

---

## 🚀 Quick Start (local)

```bash
# Clone or download the folder, then open in your browser:
open index.html

# Or serve with a local dev server (optional, avoids CORS issues):
npx serve .
# → http://localhost:3000
```

No build step, no npm install needed.

---

## 📬 Step 1 — Connect Formspree

The contact form submits to [Formspree](https://formspree.io) — a free service that handles email delivery with zero backend code.

1. Go to **https://formspree.io** and sign up (free tier: 50 submissions/month).
2. Click **New Form** → name it (e.g. "Portfolio Contact").
3. Copy your unique form endpoint:
   ```
   https://formspree.io/f/xxxxxxxx
   ```
4. Open `index.html`, find this line (around line 185):
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
   Replace `YOUR_FORM_ID` with your actual form ID:
   ```html
   action="https://formspree.io/f/xyzabcde"
   ```
5. **That's it.** Test by submitting the form — you'll receive an email at the address linked to your Formspree account.

**Tip:** Formspree also offers spam filtering, reCAPTCHA, and custom redirect URLs on paid plans.

---

## 🐙 Step 2 — Push to GitHub

```bash
# Initialize git (skip if already done)
git init
git add .
git commit -m "Initial portfolio commit"

# Create a repo on GitHub (github.com/new), then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

---

## 🌐 Step 3a — Deploy on GitHub Pages

GitHub Pages is free and perfect for static sites.

1. In your GitHub repo, go to **Settings → Pages**.
2. Under **Source**, select `main` branch → `/ (root)` folder → **Save**.
3. Your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO/
   ```

> Changes pushed to `main` auto-deploy within ~1 minute.

---

## ▲ Step 3b — Deploy on Vercel (recommended — faster CDN)

1. Go to **https://vercel.com** and sign in with GitHub.
2. Click **Add New → Project**.
3. Import your GitHub repository.
4. Leave all settings as default (Vercel auto-detects a static site).
5. Click **Deploy**.
6. Your site is live at `https://YOUR_PROJECT.vercel.app`

**Custom domain:** In Vercel dashboard → **Domains** → add your domain and follow the DNS instructions.

---

## 🎨 Customisation Checklist

| What to change | Where |
|---|---|
| Your name | `index.html` — `<h1 class="hero__name">` |
| Role / title | `index.html` — `<p class="hero__role">` |
| Hero intro text | `index.html` — `<p class="hero__intro">` |
| About bio | `index.html` — `about__text` section |
| Skills lists | `index.html` — `skill-card__list` items |
| Project details | `index.html` — `project-card` articles |
| Live demo / GitHub links | `index.html` — `project-card__links` `<a href="#">` |
| Contact email | `index.html` — `contact__meta` `<a href="mailto:...">` |
| Social links | `index.html` — `footer__social` `<a href="...">` |
| Accent colour | `style.css` — `--accent: #6ee7b7;` |
| Formspree endpoint | `index.html` — `form action="..."` |

---

## 📄 License

MIT — use freely for personal and commercial projects.
