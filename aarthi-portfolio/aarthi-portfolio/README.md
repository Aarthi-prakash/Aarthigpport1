# Aarthi G — Portfolio Website

A fully interactive personal portfolio built with **HTML, CSS, and JavaScript** — no frameworks, no build tools. Just open `index.html` in a browser.

---

## 📁 Project Structure

```
aarthi-portfolio/
├── index.html          ← Main HTML (all sections)
├── css/
│   └── style.css       ← All styles & animations
├── js/
│   ├── loader.js       ← Page loading animation
│   ├── cursor.js       ← Custom cursor with trailing ring
│   ├── canvas.js       ← Animated particle network background
│   ├── nav.js          ← Sticky nav, active links, mobile hamburger
│   ├── reveal.js       ← Scroll-triggered fade-up animations
│   ├── typing.js       ← Typewriter effect in the hero
│   └── projects.js     ← Click-to-expand project accordion
└── README.md
```

---

## 🚀 How to Run

### In VS Code
1. Open the `aarthi-portfolio` folder: **File → Open Folder**
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **"Open with Live Server"**
4. Opens at `http://127.0.0.1:5500`

### In IntelliJ IDEA
1. Open the `aarthi-portfolio` folder: **File → Open**
2. Open `index.html`
3. Hover over the file — browser icons appear top-right
4. Click any browser icon (Chrome recommended) to launch

### Direct (no editor needed)
- Double-click `index.html` — opens directly in your default browser

---

## ✨ Features

| Feature | File |
|---|---|
| Page loader with count-up percentage | `js/loader.js` |
| Custom cursor + trailing ring | `js/cursor.js` |
| Animated particle network | `js/canvas.js` |
| Sticky nav + active section highlight | `js/nav.js` |
| Mobile hamburger menu | `js/nav.js` |
| Scroll-triggered reveal animations | `js/reveal.js` |
| Typewriter role cycling in hero | `js/typing.js` |
| Project accordion (click to expand) | `js/projects.js` |

---

## 🎨 Customisation

- **Colors** → edit CSS variables at the top of `css/style.css` under `:root`
- **Content** → edit text directly in `index.html`
- **Typing roles** → edit the `roles` array in `js/typing.js`
- **Social links** → replace `#` in `index.html` with your LinkedIn/GitHub URLs

---

## 🌐 Deploy for Free

| Platform | Steps |
|---|---|
| **Netlify Drop** | Go to [app.netlify.com/drop](https://app.netlify.com/drop), drag & drop the folder |
| **GitHub Pages** | Push to GitHub → Settings → Pages → Deploy from branch |
| **Vercel** | `npx vercel` in the folder (no config needed) |
