# EMO Keys / BanglaKeys — Official Portal, Virtual Phone Demo & Live Wallpaper Hub

Official web portal hosted on Vercel (`https://www.naxxivo.online`) serving bilingual web pages, a real-engine Virtual Phone Bangla keyboard playground, and static JSON feeds (`/feed.json`, `/stickers.json`, `/wallpapers.json`) for the EMO Keys Android keyboard.

---

## BanglaKeys Virtual Phone Demo

Browser-embedded Virtual Phone built directly from the Android app's typing engine and visual themes:

- **`src/data/keyboardPhonetic.ts`** — Exact port of `Phonetic.kt` (Avro-style Roman → Bangla lookup tables & conjunctive algorithm, e.g. `"khub"` → `"খুব"`, `"ami bangla"` → `"আমি বাংলা"`).
- **`src/data/keyboardLayout.ts`** — Exact 4-row QWERTY weights and `bottomRow()` proportions from `Layouts.kt`.
- **`src/data/keyboardThemes.ts`** — Authentic palette tokens for 8 real `KeyboardTheme.kt` styles (`Purple EMO`, `Blue EMO`, `System`, `Pixel Arcade`, `Grass Blocks`, `AMOLED`, `Neon Cyber`, `Sakura`) across `glass`, `flat`, `pixel`, `block`, and `neon` renderers.
- **`src/components/VirtualPhoneKeyboard.tsx`** — Featured in the Home hero, dedicated `/try` playground, and reused as the interactive overlay inside `/wallpapers`.

---

## How to Add More Live Wallpaper Videos

1. Compress your muted looping video to H.264 `.mp4` (`yuv420p`, `-an`, `-movflags +faststart`, target 1–3 MB) and create a `.webp` poster thumbnail:
   ```bash
   ffmpeg -y -i input.mp4 -an -c:v libx264 -pix_fmt yuv420p -crf 25 -preset medium -movflags +faststart -vf "scale='min(1080,iw)':-2" public/wallpapers/my-wallpaper.mp4
   ffmpeg -y -i public/wallpapers/my-wallpaper.mp4 -frames:v 1 -c:v libwebp -q:v 82 public/wallpapers/thumbs/my-wallpaper.webp
   ```
2. Register the new wallpaper object inside `public/wallpapers.json` with its matching `accentColor`, `secondaryColor`, `keyTintColor`, `keyTextColor`, `recommendedKeyStyle` (`glass_neon`, `amoled_outline`, `frosted_soft`, or `minimal_matte`), `recommendedKeyOpacity`, and `recommendedDimOpacity`.
3. Every entry registered in `public/wallpapers.json` automatically appears on `/wallpapers` with interactive original-layout Bangla/English typing over the video loop and syncs to the Android keyboard app.

---

## How to Update the Android APK

1. Drop or replace your compiled Android APK inside the dedicated folder **`public/apk/`**:
   - Default file path: `public/apk/emo-keys_naxxivo.online.apk`
2. Optionally update `public/apk/release.json` with the new `version`, `sizeLabel`, `updatedAt`, or `fileName` (`downloadName`).
3. The **Download EMO Keys APK** button on the Home page automatically pulls metadata from `/apk/release.json` and serves the `.apk` directly from `/apk/`.

