# Oak & Ember — Web Project

This is a small static demo site for a furniture shop called "Oak & Ember".

What's included
- `index.html` — main page with hero and products
- `style.css` — all styles for the site (responsive hero, product grid, navbar)
- `app.js` — renders product cards and implements the image modal and mobile nav
- `assets/` — example product images
- `landingpage.png` — hero image

Run locally
1. Open `index.html` in your browser (double-click or right-click → Open with).
2. Or serve with a simple static server (Node.js required):

```powershell
# from the project root
npx http-server -c-1 .
# then open http://localhost:8080
```

Notes
- The repo is intentionally simple and static — no build step required.
- The mobile nav uses a small JS toggle in `app.js` and the product modal shows clicked images.

Next steps you might want
- Improve accessibility (focus management for the modal and menu)
- Add tests or linting
- Deploy with GitHub Pages or Netlify

Author: vincelqnto