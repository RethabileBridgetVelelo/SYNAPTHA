# SYNAPTHA

Humans learn, then explain it to SYNA, a curious AI teacher who asks questions, reacts with expressions, speaks aloud and saves what she understands.
By Rethabile Velelo, founder of Velelo Technology.

Built with HTML, CSS, JavaScript and React (loaded from a CDN, no build step).

## Put it on GitHub Pages
1. Create a new repository on GitHub (for example `synaptha`).
2. Upload everything in this folder: `index.html`, `style.css`, `app.js`, `README.md` and the `assets` folder.
3. Go to Settings > Pages, choose Deploy from a branch, pick `main` and `/ (root)`, then Save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/synaptha/`.

## QR code
Open `app.js` and set `GUIDE_URL` near the top to your guide page link. Or paste the link into the Guide tab and save the QR image.

## Notes
- Voice uses the browser's built-in speech, so the voice differs by device. Lip movement follows the spoken words closely, not frame-perfect.
- SYNA's memory is saved in the browser (localStorage) on each device.
