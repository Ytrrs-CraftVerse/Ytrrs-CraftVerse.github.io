# Vedant Jha — Portfolio (`ytrrs-craftverse.github.io`)

Minimal, responsive static portfolio hosted on GitHub Pages.

## Local Preview
Open `index.html` in a browser or serve locally:
```powershell
python -m http.server 8000
```

## Deploy to GitHub Pages
1. Create a public repo named `Ytrrs-CraftVerse.github.io` on GitHub.
2. Push this folder:
```powershell
cd "C:\Users\VEDANT\.gemini\antigravity\scratch\Ytrrs-CraftVerse.github.io"
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/Ytrrs-CraftVerse/Ytrrs-CraftVerse.github.io.git
git push -u origin main
```
3. In GitHub repo **Settings → Pages**, confirm source is **Deploy from a branch (`main` / root)**.
Your site will go live at `https://ytrrs-craftverse.github.io/`.
