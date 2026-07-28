# Wenpeng Mu — Academic Homepage

A responsive one-page academic homepage prepared for GitHub Pages.

## 1. Preview locally

You can open `index.html` directly, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 2. Personalize the site

1. Put your portrait in `assets/` and change the image path in `index.html` (currently `assets/profile-placeholder.svg`).
2. Put your CV at `assets/Wenpeng_Mu_CV.pdf`.
3. Replace the `#` placeholders for Google Scholar, DBLP, ORCID, paper, code and project links.
4. Edit News and Publications directly in `index.html`.
5. Verify all dates, publication statuses and award names before publishing.

The page has an initials-based fallback avatar, so it remains usable before `profile.jpg` is added.

## 3. Publish with GitHub Pages

Create or use the repository:

```text
mwp-create-wonders.github.io
```

Push the files to the repository root:

```bash
git add .
git commit -m "Create academic homepage"
git push origin main
```

In GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and save.

## Structure

```text
.
├── index.html
├── README.md
└── assets
    ├── styles.css
    ├── script.js
    ├── profile-placeholder.svg  # replace with your portrait
    └── Wenpeng_Mu_CV.pdf      # add yourself
```
