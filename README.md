# Tejas — Data Analyst Portfolio

A fast, zero-build, fully editable static portfolio website for **Tejas (Data Analyst)** — designed so you own 100% of the code and can host it on a **free HTTPS domain forever** with GitHub Pages (or Netlify, Cloudflare Pages, or Firebase Hosting).

Portfolio:  https://tejas142005.github.io/
Netlify : https://tejas-thotam.netlify.app/

---

## Project Structure

```text
tejas-portfolio/
├── index.html                   # Page layout & semantic HTML
├── styles.css                   # Responsive styling + Light/Dark theme
├── app.js                       # Interactive charts, filters, modal & SQL Lab
├── data.js                      # 👈 EDIT THIS FILE to customize all your content
├── favicon.svg                  # Analytics bar icon
├── assets/                      # Drop your Tejas_Resume.pdf here
├── .nojekyll                    # Serves static files cleanly on GitHub Pages
└── .github/workflows/deploy.yml # Automatic free deploy on push to main
```

---

## 1. Customize Your Content (5 Minutes)

Open **`data.js`** in any editor and update:
1. **`profile`**: Your location, bio paragraphs, public email, GitHub URL, and LinkedIn URL.
2. **`resumeUrl`**: Put your PDF in `assets/Tejas_Resume.pdf` and set `resumeUrl: "assets/Tejas_Resume.pdf"`.
3. **`skills`**: Add, remove, or reorder tools and levels.
4. **`projects`**: Replace the 4 starter template case studies with your own real projects, GitHub repo links, and live Power BI / Tableau dashboard URLs (then change `isSample: true` to `isSample: false` to remove the amber badge).
5. **`contactFormEndpoint`** *(optional)*: Paste a free [Formspree](https://formspree.io) form endpoint so visitors can submit messages directly. When left blank, the form opens a pre-filled email draft via `mailto:`.

---

## 2. Preview Locally

No Node.js required! With Python (already installed on your PC):

```powershell
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

---

## 3. Deploy Free on GitHub Pages (`https://tejas142005.github.io`)

You have **full ownership and control** of everything — your GitHub account owns the code, the deployment workflow, and the free domain.

### Option A: Automatic CLI Setup
1. Install GitHub CLI (`winget install GitHub.cli`) or enable the GitHub plugin and sign in to your account (`Tejas142005`).
2. Create a public repo named **`Tejas142005.github.io`** (gives you the cleanest URL: `https://tejas142005.github.io/`).
3. Push this folder to `main`:
   ```powershell
   git remote add origin https://github.com/Tejas142005/Tejas142005.github.io.git
   git push -u origin main
   ```
4. In GitHub → **Settings → Pages → Source**, select **GitHub Actions**.

Every time you edit `data.js` and push, your live site updates automatically within ~30 seconds!

### Option B: Zero-CLI Drag & Drop (Netlify Drop)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and sign up for free.
2. Drag the `tejas-portfolio` folder into the browser window.
3. You immediately get a live `https://<your-name>.netlify.app` URL under your account.

### Option C: Free Cloudflare Pages or Firebase Hosting
Both work out of the box since there is no build step — publish the root folder `.`.
