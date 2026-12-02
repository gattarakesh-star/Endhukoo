# ✨ Animated ASCII Portrait — Vercel edition

A photo turned into a **living portrait made of glowing ASCII characters**. It
breathes, blinks, follows your cursor and its hair moves in the wind. This
version adds a **song**, a cinematic **Enter** screen, a **music toggle**, and
is ready to deploy as a static site on **Vercel** — no build step, no libraries.

Original project by [@aiwithaarzoo](https://www.instagram.com/aiwithaarzoo/),
MIT licensed.

---

## 1. Add your photo and song

Two files, exact names:

```
assets/portrait.jpg     ← your photo
assets/song.mp3         ← your song
```

If you prefer different names or formats, change the two paths at the top of
**`portrait.js`**:

```js
window.SITE = {
  song: "assets/song.mp3",
  ...
};
window.PORTRAIT_SRC = "assets/portrait.jpg";
```

**Tips**

- Photo: 700–1200 px wide is enough. A plain light background or a cut-out PNG
  gives the cleanest result.
- Song: 3–8 MB is a good size. Use audio you have the right to publish.
- Filenames are case-sensitive on Vercel: `Portrait.JPG` ≠ `portrait.jpg`.
- Everything in this folder becomes public when you deploy.

> Why an **Enter** screen? Every modern browser blocks audio until the visitor
> clicks or taps something. The screen is the permission gesture: one click
> starts the reveal and eases the song in, with no autoplay warning.

---

## 2. Line the eyes up (1 minute)

The blinking and eye-tracking need to know where your eyes are.

1. Open the site (`localhost`, or the deployed URL).
2. Press **`C`**.
3. Click the centre of the **left eye**, the **right eye**, then the **bottom of
   the chin**.
4. The page copies the finished `eyes` / `face` values to your clipboard and
   shows them on screen.
5. Paste them over the `eyes` and `face` lines in **`portrait.js`** and reload.

Press **`D`** at any time to see your photo with the eye/face shapes drawn in
green over it. Press **`D`** again to hide them.

If your hair blows the wrong way, change `wind: { x: 1, y: -0.2 }` — `x: -1`
blows left, `y: -0.2` slightly up.

---

## 3. Deploy to Vercel

### Option A — from GitHub (recommended)

1. Create a repository and push this folder (make sure `assets/portrait.jpg`
   and `assets/song.mp3` are committed).
2. Go to [vercel.com/new](https://vercel.com/new) → **Import** the repository.
3. Settings:
   - **Framework Preset:** Other
   - **Build Command:** leave empty
   - **Output Directory:** leave empty (or `.`)
   - **Root Directory:** the folder that contains `index.html`
4. **Deploy.** Every future push updates the site.

### Option B — from your terminal

```bash
cd animated-ascii-portrait-vercel
npx vercel          # preview
npx vercel --prod   # production
```

`vercel.json` is already included and only adds two small security headers.
You can delete it and the site will still deploy.

---

## 4. Make it yours

All text, audio and portrait settings live in **`portrait.js`**:

```js
window.SITE = {
  title: "Animated ASCII Portrait",   // big name on the opening screen
  eyebrow: "A LIVING PORTRAIT",       // tiny line above it
  subtitle: "Made of light, characters and a little wind.",
  song: "assets/song.mp3",
  volume: 0.55,                       // 0 = silent, 1 = full
  credit: "@aiwithaarzoo",            // "" hides the link
  creditUrl: "https://www.instagram.com/aiwithaarzoo/"
};

window.PORTRAIT_SETTINGS = {
  eyes:  [ ... ],                     // set by pressing C
  face:  { ... },                     // set by pressing C
  wind:  { x: 1, y: -0.2 },
  body:  [],                          // optional dark-clothing polygons
  hand:  [],                          // optional hand outline
  fingers: []                         // optional finger lines
};
```

Fine-tuning lives in **`animated-ascii.js`**:

| Constant         | Default              | Effect                                    |
| ---------------- | -------------------- | ----------------------------------------- |
| `CHAR_SIZE`      | `9.5`                | Glyph height in px. Lower = more detail.  |
| `RAMP`           | `" .:-~=+*?!7%8@0"`  | Characters from lightest to densest.      |
| `REVEAL_SECONDS` | `3.4`                | Length of the opening reveal.             |

To hide the music button entirely, set `song: ""` — the Enter screen remains
(and the portrait runs silently).

---

## Controls

| Action                  | What happens                                        |
| ----------------------- | --------------------------------------------------- |
| Move the mouse          | Ripples + spotlight follow you; the eyes follow too |
| Click / tap             | A ripple spreads through the portrait               |
| **`M`** or the ♪ button | Mute / unmute the song                              |
| **`T`**                 | Dark ↔ paper theme                                  |
| **`S`**                 | Save the current frame as a PNG                     |
| **`R`**                 | Replay the reveal                                   |
| **`C`**                 | Set-up: click both eyes and the chin                |
| **`D`**                 | Show the photo and settings as green shapes         |
| Drop a photo            | Preview a different photo instantly                 |

Touch screens work: tap to enter, tap for ripples.

---

## Troubleshooting

**The site shows “Choose a photo” instead of my portrait.**
The photo path is wrong or the file was not committed. Check
`window.PORTRAIT_SRC` in `portrait.js`, and confirm `assets/portrait.jpg` exists
in the deployed repository (same upper/lower case).

**The song does not play.**
Tap **Enter** first (browsers require a gesture), then use the ♪ button. Check
that `assets/song.mp3` exists and that the path in `SITE.song` matches. The
browser console will say `Could not load the song …` if it is missing.

**The portrait is a dark blob / mostly empty.**
Use a photo with a plain, light background or a transparent cut-out PNG, with
the face clearly separated from the hair.

**The eyes blink in the wrong place.**
Press `C` and repeat the three clicks, then paste the new values into
`portrait.js` and redeploy.

**My photo is huge and the site is slow.**
Resize it to about 700–1200 px wide and save as JPEG/WebP. A 5 MB photo is
unnecessary; the portrait is drawn from a tiny grid of characters.

---

## Files

| File                | What it is                                                |
| ------------------- | --------------------------------------------------------- |
| `index.html`        | The page, opening screen and audio button                 |
| `style.css`         | Layout, opening screen, controls, messages                |
| `animated-ascii.js` | Photo → characters, animation, music, interaction         |
| `portrait.js`       | **Your settings**: photo path, song, title, eyes, face    |
| `assets/`           | Put `portrait.jpg` and `song.mp3` here                    |
| `vercel.json`       | Optional Vercel security headers                          |
| `LICENSE`           | MIT                                                       |

---

## License

MIT. Original concept and engine by [@aiwithaarzoo](https://www.instagram.com/aiwithaarzoo/).
Your photo and song remain yours — only publish media you have the rights to.
