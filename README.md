# ⭐ Star of Bethlehem — A Christmas Journey

A free, web-based Christmas game for kids ages **8–14**, in **English, Dutch and German**. No accounts, no ads, no tracking, no in-app purchases — progress is stored only on the device.

Players pick one of seven characters and follow that character's journeys through the Christmas story, earning ⭐ stars, rising through ranks, unlocking more characters, and building a personal nativity scene.

## Run it locally

```bash
cd <this folder>
python3 -m http.server 8000   # or: npm start
```

Then open http://localhost:8000 in an iPad on the game network.

## Languages, voice & sound

On first launch the player picks **🇬🇧 English, 🇳🇱 Nederlands or 🇩🇪 Deutsch**. All UI and story content is translated (`js/content-*.js`, `js/quests-*.js`, `js/i18n.js`). Dialogue roles in as text **and** is read aloud (browser speech synthesis, nl-NL / de-DE / en-US). A global 🔊 button top-right on every screen toggles all sound + voice. Each quest opens with a short gospel-based context intro (Matthew / Luke / John / Isaiah / Micah / Hosea references). Quiz questions include a **💡 help line** showing the Bible verse with the answer, an explanation after every answer, and occasional silly wrong options.

## v6 highlights

- **New procedural backdrops** (`js/backdrop.js`): seeded RNG (consistent but not gridded), ridgelines as sums of sine waves in 4 depth layers (farther = lighter/bluer), strict 5-6 colour palettes with one warm light source, vignette + grain, animated overlays (twinkling stars, drifting clouds, wind-blown sand, fireflies, flickering windows, stable glow). Static layers are rendered once to an offscreen canvas; only overlays animate. Scene types fixed: flat-roofed limestone town, cave-style stable with warm light spilling out, ochre dunes with lit edges, olive terraces with stone walls.
- **Star mini-game reworked** per mockup: simple night backdrop, 6 small pale stars (turn red when tapped) and one big pulsing yellow star to find.
- **Fixed broken mini-game input**: a `t` parameter shadowed the i18n function inside `drawFrame`, throwing every frame — clicks never registered in stars/path/sheep.
- **Single sound button** (music follows the sound toggle).
- Soft contact shadows under figures in the sheep game and nativity scene.

## v5 highlights

- **Sound actually works** — fixed an inverted check in `initAudio()` that kept the AudioContext from ever being created, plus a new original bell-loop background music with a separate 🎵 music toggle (ducks while voice plays), and per-language voice selection via `getVoices()`.
- **Fair quizzes** — options are shuffled at runtime, so the correct answer is no longer almost always the first option. The last question's explanation stays readable behind a "Next ▶" tap and is read aloud.
- **Localized mini-games** — all mini-game HUD/overlay strings (en/nl/de) moved to `i18n.js`.
- **Frame-rate independent** — mini-game movement uses delta time (120 Hz iPads no longer run twice as fast), and the render loop pauses when the tab is hidden.
- **Safer caching** — `sw.js` is network-first for HTML/JS (cache `bethlehem-v5`), falls back to `index.html` only for navigations, and no longer force-activates mid-game via `skipWaiting()`.
- **Content parity enforced** — `npm run validate` now checks cross-language stars/piece/steps/quiz answers and answer clustering, and that `sw.js`/`package.json` versions match. Fixed German drift in `lp-cozy`, `my-road`, `jo-doors`, `kd-help`, `an-star`.
- **Safer scene & UI** — nativity pieces only snap to their logical slots, hold-to-confirm (1.5 s) for "reset all progress", portrait-mode "rotate your device" overlay, `devicePixelRatio` capped at 2, `apple-mobile-web-app-title` meta, `_headers` for Cloudflare caching, save format versioned.
- **CI** — GitHub Actions runs the validator on every push/PR.

## v4 highlights

- **German content** — full `de` translation: `js/content-de.js`, `js/quests-de-a.js`, `js/quests-de-b.js`, `de` UI strings, `de-DE` voice.
- **★★★ journeys** — every journey tile and completion screen shows a three-star rating (★★★) next to the points earned.
- **Rank celebration** — earning a new rank triggers a full-screen confetti celebration with a fanfare before returning to the hub.
- **Mini-game changes** — *stars*: bigger pulsing special star with a golden ring; *path*: glowing golden trail behind completed steps and a lit-path finale; *sheep*: bobbing sheep plus a rare golden sheep worth double.
- **Background redesigns** — richer layered backdrops for night, day, desert, hills, stable and town scenes (gradients, moon/sun, village silhouettes, windows).
- **Nativity scene layering** — the scene is painted in ordered layers: sky → stars → moon → star glow → hills → ground → stable → slots → pieces (sorted back-to-front) → hint.

## Progression & unlocking

Characters unlock in sequence: the **wise man, shepherd and little sheep** are available from the start. **Mary and Joseph** unlock when at least 2 of those three have completed all their journeys. The **angel and the child of Bethlehem** unlock once both Mary and Joseph are done. Locked characters show a "waiting to be unlocked" tag on the home screen (all 7 shown in one row). Each character has journeys shown as tiles; each completed journey earns stars (★★★) and some unlock a nativity piece.

## Mini-games

- **stars:** round-based: each round shows 1–15 white stars with one bigger, pulsing soft-yellow star to find; one countdown runs across all rounds (e.g. find 6 stars in 25s).
- **sheep:** tap wandering sheep to gather the flock.
- **path:** tap glowing stones in numbered order; completed steps leave a golden trail.
- **quiz:** 3 questions with help-line verses and explanations.

Each mini-game runs in a themed backdrop (`night`, `day`, `desert`, `hills`, `stable`, `town`).

## The nativity scene

A primordial canvas-drawn stable landscape (dark blue starry sky, glowing star, hills — no external images, so no licensing issues), painted in layers. Pieces snap to logical spots: Mary/Joseph/baby/manger at the stable center, shepherd and sheep on the left field, the wise man in the right, star and angel in the sky, palm at the edge. Collected pieces live in a vertical tray on the left under the back button.

## Install on an iPad (PWA)

In Safari: share → **"Add to Home Screen"** → fullscreen, offline-capable. PNG icons (`icon-192/512`, maskable, `apple-touch-icon.png`) are included for the iOS home-screen icon; `icons/icon.svg` is the favicon fallback. `sw.js` caches the app shell (cache version `bethlehem-v5`).

## Deploy (free)

Push this folder to any static host — Cloudflare Pages, Netlify, Vercel, GitHub Pages — and share the URL or a QR code. A custom domain costs about $10/year. No server or database needed.

## Project structure

```
index.html              entry point, PWA meta, service worker registration
manifest.webmanifest    installable app metadata
sw.js                   offline cache (app shell, bethlehem-v5)
css/style.css           UI theme, safe-area aware for iPad
js/main.js              boot, language picker, unlock progression, character select, hub with quest tiles
js/data.js              shared constants + content loader (en/nl/de)
js/content-en.js        English core: characters, ranks, pieces, quest ids
js/content-nl.js        Dutch core
js/content-de.js        German core
js/quests-en-a.js       English quests: wise man (6), shepherd (5), sheep (5)
js/quests-en-b.js       English quests: Mary, Joseph, angel, child (5 each)
js/quests-nl-a.js       Dutch quests: wise man, shepherd, sheep
js/quests-nl-b.js       Dutch quests: Mary, Joseph, angel, child
js/quests-de-a.js       German quests: wise man, shepherd, sheep
js/quests-de-b.js       German quests: Mary, Joseph, angel, child
js/i18n.js              UI strings (en/nl/de)
js/quest.js             quest runner (rolling text, voice-over, choices, mini-games, rewards, rank celebration)
js/minigames.js         4 mini-games with scene backdrops
js/scene.js             nativity scene builder (layered canvas, logical slots, left tray)
js/save.js              localStorage persistence (lang, sound, `progress`)
js/audio.js             WebAudio sfx + speech-synthesis voice-over
js/view.js              canvas letterbox transform
tools/make_icons.js     regenerates the PNG app icons (npm run icons)
tools/validate.mjs      content integrity checks incl. en/nl/de parity (npm run validate)
```

## Editing the game

All story content lives in the `js/quests-*.js` files — keep en/nl/de in sync (`npm run validate` checks parity). Each quest: optional `intro` (gospel context), then steps:

- `{ t:"d", who, text }` — dialogue (rolled + voiced)
- `{ t:"choice", text, options: [{ label, stars, reply }] }` — choice with bonus stars
- `{ t:"game", game, scene, cfg, text }` — mini-game with themed backdrop

Quiz questions support `note` (explanation), `ref` + `verse` (💡 help line). Completing a quest with a `piece` field unlocks that piece in the scene builder.

## Privacy

The game collects nothing: no accounts, no analytics, no third-party scripts, no network calls. All progress stays in the device's `localStorage`. Keep it that way to stay COPPA / GDPR-friendly for the 8+ age group.
