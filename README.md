# 🎂 Birthday Website Template — Lavender Edition

A cinematic birthday website template. Built with React + Vite.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
# Opens on http://localhost:5175
```

---

## ✏️ How to Customize (per client)

### Step 1 — Edit `src/config.js`
This is the **only file** you need for most customizations:
- `name` / `nickname` — the birthday girl's name
- `age` / `birthday` — her age and birthday date
- `lockScreen.password` — the password (and hint)
- `hero` — the text shown on the home screen
- `letter.lines` — the love letter content
- `music` — SoundCloud embed URLs
- `gallery` — Imgur photo links
- To **hide a tab**, set `visible: false` in the `tabs` array

### Step 2 — Edit `src/data/people.js`
Add all the friends/family notes here. For each person:
```js
{
  id: 1,
  name: "Friend Name",
  relation: "Best friend 💜",
  photo: "https://i.imgur.com/XXXXX.jpg", // or "" for initials
  note: "Their birthday message here.",
}
```

### Step 3 — Deploy to Vercel
1. Push to GitHub
2. Import repo in Vercel
3. Deploy — done!

---

## 🎨 Color Theme

All colors live in `src/index.css` under `:root`. The current theme is **lavender**.
To change the theme, just update the CSS variables — the whole site recolors instantly.

Key variables:
- `--color-primary` — main lavender purple `#9b7fd4`
- `--color-accent` — soft pink `#d4a0c8`
- `--color-bg` — page background `#faf8ff`

---

## 📁 Project Structure

```
src/
  config.js          ← ✏️ Main customization file
  data/
    people.js        ← ✏️ Friends' notes
  components/
    LockScreen.jsx
    HomeTab.jsx
    MusicTab.jsx
    LetterTab.jsx
    NotesTab.jsx
    GalleryTab.jsx
    NavBar.jsx
  App.jsx
  main.jsx
  index.css          ← Colors & global styles
```

---

## 💡 Tips

- **SoundCloud embeds**: Go to a track → Share → Embed → copy the `src` URL from the iframe code
- **Photos**: Upload to [Imgur](https://imgur.com), right-click the image → Copy image address (should end in `.jpg` or `.png`)
- **Password**: Keep it something personal the birthday girl would know (favourite colour, song, etc.)
- **Port**: Runs on 5175 (so it doesn't clash with dadebday on 5174)
