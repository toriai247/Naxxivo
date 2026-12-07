# EMO Keys Hub (`https://www.naxxivo.online`)

Official portal and static JSON/asset hub for **BanglaKeys & EMO Keys** Android keyboard.

## Static Sync Endpoints (Vercel CDN + CORS Enabled)

- `/feed.json` — Live update banners, feature announcements, news, and changelog sync.
- `/stickers.json` — Remote 512×512 transparent PNG & WebP sticker packs (`public/stickers/`).
- `/wallpapers.json` — Live Keyboard Video Wallpapers manifest (`public/wallpapers/` & `public/wallpapers/thumbs/`).
- `/wallpapers` — Interactive web gallery where visitors can filter categories and preview a simulated glass keyboard overlay directly on top of each muted looping `.mp4` wallpaper.

---

## How to Add More Live Wallpaper Videos

Follow these steps to add a new compressed looping `.mp4` wallpaper to `public/wallpapers/` and register it in `public/wallpapers.json` so both the website and EMO Keys Android app pick it up automatically:

### 1. Compress the Source Video (Target 1–3 MB, No Audio, Seamless Loop)

Use `ffmpeg` to encode a 1280×720 H.264 MP4 with no audio stream and `faststart` metadata so Android MediaCodec / ExoPlayer and mobile browsers start playback instantly:

```bash
ffmpeg -y -i input-source.mp4 \
  -t 6 \
  -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,format=yuv420p" \
  -c:v libx264 -profile:v high -level 4.0 -preset medium -crf 23 \
  -maxrate 2500k -bufsize 5000k -g 30 -an -movflags +faststart \
  public/wallpapers/your-wallpaper-slug.mp4
```

### 2. Generate a Fast WebP Thumbnail

Extract frame 1 (or a clean midpoint frame) as a lightweight `800×450` WebP poster thumbnail inside `public/wallpapers/thumbs/`:

```bash
ffmpeg -y -ss 00:00:01 -i public/wallpapers/your-wallpaper-slug.mp4 \
  -vframes 1 -vf "scale=800:450:flags=lanczos" -c:v libwebp -quality 84 \
  public/wallpapers/thumbs/your-wallpaper-slug.webp
```

### 3. Register the Entry in `public/wallpapers.json`

Check the MP4 file size in kilobytes (`du -k public/wallpapers/your-wallpaper-slug.mp4`) and add a new object to the `"wallpapers"` array in `public/wallpapers.json`:

```json
{
  "id": "your_wallpaper_slug",
  "title": "Your Wallpaper Title",
  "titleBn": "বাংলা শিরোনাম",
  "category": "anime",
  "videoUrl": "/wallpapers/your-wallpaper-slug.mp4",
  "thumbnailUrl": "/wallpapers/thumbs/your-wallpaper-slug.webp",
  "durationSec": 6,
  "fileSizeKb": 1850,
  "accentColor": "#C832FF",
  "secondaryColor": "#FF2E54",
  "keyTintColor": "#1A1226",
  "keyTextColor": "#F8F3FF",
  "recommendedKeyStyle": "glass_neon",
  "recommendedKeyOpacity": 0.42,
  "recommendedDimOpacity": 0.25,
  "isNew": true
}
```

Supported `category` values: `"anime"`, `"neon"`, `"amoled"`, `"nature"`, `"minimal"`.
Supported `recommendedKeyStyle` values: `"glass_neon"`, `"amoled_outline"`, `"frosted_soft"`, `"minimal_matte"`.

---

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```
