# Dyan Bentar Bhaswara Siwi — GitHub Pages Portfolio

Editorial portfolio & ATS-ready resume built with **React 19 + TypeScript + Tailwind CSS v4 + Motion**, pre-built for direct GitHub Pages deployment from the repository root.

## Structure

- `index.html` & `assets/` — Production static build (`vite build --base=./`) served directly by GitHub Pages.
- `.nojekyll` — Disables Jekyll processing on GitHub Pages for fast static delivery.
- `source/` — Full React + TypeScript + Tailwind CSS source code (`src/data/portfolioData.ts`, components, etc.).

## Features

- **Editorial Light & Dark Mode:** Warm alabaster (`#fdfbf6`) & bronze-espresso (`#7a4e2d`) aesthetic with `Fraunces`, `Plus Jakarta Sans`, and `JetBrains Mono`, plus an interactive magnetic micro-block canvas (`AmbientBackground`).
- **Dual Layout (Portfolio ↔ ATS Resume):** Live switch between the editorial portfolio and a clean single-column ATS resume (`AtsResumeView`), plus one-click **Save ATS PDF** (`window.print()`).
- **SEO & Automated Parsers:** Semantic HTML, OpenGraph metadata, and Schema.org `Person` JSON-LD.
- **Privacy-Aware `.gitignore`:** Excludes raw source PDFs (`Profile.pdf`, `Dyan_Bentar_Bhaswara_Siwi_Resume.pdf`, `*.pdf`), `.zip` archives, and `source/node_modules/`.

## Updating Content & Rebuilding

1. Edit profile data in `source/src/data/portfolioData.ts` (or components under `source/src/components/`).
2. Rebuild static assets with a relative base path:

```powershell
cd source
npm install
npm run build -- --base=./
```

3. Copy `source/dist/index.html` and `source/dist/assets/*` back to the repository root (`index.html` and `assets/`).

## Local Preview

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy to GitHub Pages

```powershell
git init
git add .
git commit -m "feat: deploy redesigned editorial & ATS portfolio"
git branch -M main
git remote add origin https://github.com/bhaswarasiwi/dyanbentarbhaswarasiwi.github.io.git
git push -u origin main
```

Then in GitHub **Settings → Pages**:
- **Source:** `Deploy from a branch`
- **Branch:** `main` / `(root)`

> **URL Note:** Under GitHub account `bhaswarasiwi`, repo `dyanbentarbhaswarasiwi.github.io` deploys to `https://bhaswarasiwi.github.io/dyanbentarbhaswarasiwi.github.io/`. Rename the repo to `bhaswarasiwi.github.io` if you want it at `https://bhaswarasiwi.github.io/`.
