<<<<<<< HEAD
# Golden Est Properties LLC — Website

Static website. No build step, no dependencies. Open `index.html` and it runs.

```
golden-est/
├── index.html          all page content and text
├── styles.css          all styling (brand colors live at the top)
├── script.js           mobile menu, scroll effects, contact form
├── README.md           this file
└── assets/
    ├── mark.png        gold logo mark (header + footer)
    ├── favicon.png     browser tab icon
    ├── logo-signage.jpg  logo image used in the About section
    ├── hero.jpg        hero background
    ├── property-1.jpg  renovated kitchen
    ├── property-2.jpg  rental exterior
    └── renovation.jpg  work in progress
```

## Contact info already set

- Phone: (412) 420-8951
- Email: emdavetechflow@gmail.com
- Service area: Pittsburgh, Mount Lebanon & Western Pennsylvania

Change any of these with Find & Replace in VS Code (Ctrl+Shift+H / Cmd+Shift+H). Search `412` and `emdavetechflow` to catch every spot, including the phone link and the structured-data block in `<head>`.

## 1. Open it in VS Code

1. Unzip the folder somewhere you'll remember.
2. VS Code → **File → Open Folder** → select `golden-est`.
3. Install the **Live Server** extension, then right-click `index.html` → **Open with Live Server**.

## 2. Swap in your own photos

Replace files in `assets/` keeping the same filenames, or point the `src` attributes in `index.html` at new files. Recommended sizes: hero ~1800px wide, project photos ~1100px wide, JPEG quality ~80. Real photos of your own flips and rentals will convert far better than the stock imagery included here.

## 3. Make the contact form email you

The form currently shows a confirmation message but does not send anything.

1. Create a free form at https://formspree.io and copy your endpoint (looks like `https://formspree.io/f/abcdwxyz`).
2. In `index.html`, find `action="https://formspree.io/f/YOUR_FORM_ID"` and replace `YOUR_FORM_ID` with your real ID.

That's it — `script.js` detects the real endpoint and lets the form submit normally.

## 4. Put it on GitHub

Using VS Code's terminal (**Terminal → New Terminal**) inside the folder:

```bash
git init
git add .
git commit -m "Golden Est Properties website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/golden-est.git
git push -u origin main
```

Create the empty repo on github.com first (**New repository**, public, no README).

Prefer no terminal? On the repo page use **Add file → Upload files**, drag in `index.html`, `styles.css`, `script.js`, and the `assets` folder, then **Commit changes**.

## 5. Publish free with GitHub Pages

1. Repo → **Settings → Pages**.
2. Source: **Deploy from a branch**. Branch: `main`. Folder: `/ (root)`. **Save**.
3. After a couple of minutes the site is live at `https://YOUR-USERNAME.github.io/golden-est/`.

## 6. Custom domain

Buy something like `goldenestproperties.com` (Cloudflare Registrar, Porkbun, and Namecheap are all fine). Then:

1. Repo → **Settings → Pages → Custom domain** → enter your domain → **Save**.
2. At your registrar, add the DNS records GitHub shows you (four `A` records for the apex domain, or a `CNAME` for `www`).
3. Tick **Enforce HTTPS** once the certificate is issued.

## Before you go live — checklist

- [ ] Contact form connected to Formspree and tested
- [ ] Real project photos in `assets/`
- [ ] Property captions in the "Our Work" section updated to real projects
- [ ] Business email on your own domain (e.g. `info@goldenestproperties.com`) instead of Gmail
- [ ] Confirm the footer disclaimer matches how you actually operate in PA
- [ ] Test on your own phone
=======
# golden-est
>>>>>>> 0a0cbf73d407ef6db1d6775647ad38d6afe9db3d
