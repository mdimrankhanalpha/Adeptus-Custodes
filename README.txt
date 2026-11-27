ADEPTUS CUSTODES — THE GOLDEN LEGION
====================================

Files:
- index.html
- style.css
- script.js
- Post.txt
- assets/adeptus-custodes.png

Deploy:
1. Upload the entire folder contents to the root of a GitHub repository.
2. Enable GitHub Pages from Settings > Pages, deploying from the main branch / root.
3. Keep Post.txt in the repository root. Posts are separated by a dollar sign on a line by itself.
4. The website fetches Post.txt from:
   https://raw.githubusercontent.com/mdimrankhanalpha/Adeptus-Custodes/main/Post.txt

Primary portrait:
The supplied portrait is included locally at assets/adeptus-custodes.png so the site works without a remote image request. Replace that asset only if you intentionally want to change the primary portrait.

Notes:
- Infinite Profiles initializes 300 deterministic generated profiles, then appends more batches as the visitor scrolls.
- Arbitrary positive numeric IDs are resolved directly without generating all preceding profiles.
- Generated profiles and their achievements are fictional, non-canon archive entries.
- Profile artwork is procedural SVG generated locally in the browser.
- This is a static site: no login, database, API key, or backend is required.
- Google Fonts are optional; system fallbacks are provided.
