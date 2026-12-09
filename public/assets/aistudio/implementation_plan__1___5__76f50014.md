# AI Theme Generator — Full Keyboard Customization Studio

Emo Keys will gain an **AI Theme Generator** that translates natural-language descriptions (in English, Bangla, or Banglish) into a complete, live-animated keyboard theme—covering palette colors, keycap material style, press & idle UI animations, procedural animated canvas wallpapers, icon styling, and layout spacing—with multi-theme saving, manual sliders, and follow-up AI editing.

---

## User Review & Critical Decisions

> [!IMPORTANT] All four product decisions below were confirmed during planning and shape this design.

- **Entry Points (Confirmed)**: Users will open the AI Theme Generator both from a dedicated **AI Theme Generator** studio card at the top of the **Themes** tab and directly from a new **AI Theme** tile inside the **keyboard's expandable quick tool drawer**.
- **Procedural Animated Wallpapers (Confirmed)**: Instead of generating static raster images, AI will output layered **procedural animated canvas wallpaper** specs (multi-stop gradients, ambient bokeh/aurora orbs, neon gridlines, falling sakura/sparkles, cyber waves, or EMO mood aura) rendered smoothly at low battery cost behind the keys.
- **Live Refinement Flow (Confirmed)**: After generation, users see a **live interactive keyboard preview** paired with **follow-up AI prompt edits** (e.g. *"make keys glassier and slow down the sparkles"*) AND **manual fine-tuning controls** (color swatches, key opacity/radius/border/shadow sliders, animation selector, icon style, and layout spacing).
- **Multi-Theme 2-Column Storage (Confirmed)**: Users can save **multiple named AI themes**, edit/rename/duplicate/delete them, and apply any of them directly from the **2-column up-down scrollable Themes grid** alongside built-in themes.

---

## 1. Overview & Core Concept

- **What It Does**: Users describe what they want—such as *"Cyberpunk neon rain with glowing cyan glass keys, star sparks, compact spacing, and dark violet background"* or *"মিষ্টি প্যাস্টেল সাকুরা থিম, গোল নরম কী, আর হালকা পাপড়ি অ্যানিমেশন"*—and the AI acts as an expert keyboard designer trained on Emo Keys' exact styling engine. It generates a complete theme configuration JSON that immediately updates the keyboard surface, keys, icons, animations, wallpaper canvas, and layout sizing.
- **What AI Controls ("Taught" Design Vocabulary)**:
  1. **Palette & Contrast**: Background top/bottom gradient, regular key fill, function key fill, shadow, accent color, pressed key highlight, popup tint, text/hint colors, border color, suggestion pill, badge, and quick-action bar colors (with automatic WCAG legibility checks).
  2. **Keycap Style & Geometry**: Keycap material (`GLASS`, `NEON`, `THREED`, `PIXEL`, `BLOCK`, `TRANSPARENT`, `GRADIENT`, `FLAT`), corner radius, border thickness, shadow depth, key opacity, background dim, and optional monospace typography.
  3. **UI & Press Animations**: Key press overlay animation (`RIPPLE`, `GLOW`, `FLASH`, `STAR_SPARK`, `NEON_PULSE`, `CLOUD_POP`) plus subtle idle/ambient keyboard motion speed and intensity.
  4. **Procedural Animated Canvas Wallpaper**: Multi-stop background gradient, pattern motif (`AURORA_WAVES`, `NEON_GRID`, `STARFIELD`, `FLOATING_BOKEH`, `SAKURA_PETALS`, `MATRIX_RAIN`, `EMO_HALO`, `NONE`), primary/secondary effect colors, density, and motion speed.
  5. **Icons & Tool Strip Styling**: Quick-action strip tint, glyph stroke/badge accent styling, and optional paired EMO companion character form.
  6. **Layout & Proportions**: Optional layout presets/overrides for keyboard height percentage, key spacing mode (`COMPACT`, `BALANCED`, `SPACIOUS`), icon scale, and label scale (applied safely without breaking user opt-out).
- **Key Value**: Turns complex manual theme tweaking into effortless creative expression while still preserving granular control when users want to polish details.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Launch from Themes Tab or Keyboard Tool Drawer**:
   - **Themes Tab**: A prominent **AI Theme Generator** studio banner card sits right above the 2-column theme grid with quick prompt mood chips (*"Cyber Neon"*, *"Sakura Breeze"*, *"3D Pastel"*, *"AMOLED Minimal"*, *"Retro Pixel"*).
   - **Keyboard Tool Drawer**: Expanding the quick drawer reveals an **AI Theme** icon tile that opens the main app directly onto the Themes tab with the AI Theme Generator sheet ready.
2. **Describe & Generate**:
   - User types or picks a starter prompt in English, Bangla, or Banglish, optionally toggling quick scope pills (e.g., *Include Layout & Sizing*, *Pair EMO Companion*).
   - Tapping **Generate Theme** triggers streaming feedback with a clean Material 3 loading indicator showing which model/key slot is generating.
3. **Preview, Edit & Refine**:
   - An interactive **Live Keyboard Preview** renders the newly generated theme immediately (showing the procedural animated wallpaper, keycaps, icons, and press animations when tapped).
   - Below the preview, two tabs/modes make tweaking effortless:
     - **AI Refine**: Quick follow-up prompt bar + one-tap chips (*"Make Darker"*, *"More Neon"*, *"Rounder Keys"*, *"Faster Sparkles"*, *"More Compact"*) that modify the current theme spec while keeping previous choices intact.
     - **Manual Studio**: Color swatches (Background, Key, Accent, Text), Key Style chips, Press Animation chips, Wallpaper Pattern & Speed sliders, Key Radius/Opacity/Border/Shadow sliders, Icon Tint/Scale, and Layout Spacing (`Compact` / `Balanced` / `Spacious`) & Height sliders.
4. **Save & Browse in 2-Column Grid**:
   - Users can name (or accept the AI-generated emoji + title) and **Save & Apply** the theme.
   - Saved AI themes appear inside the **2-column up-down Themes grid** with an **✨ AI** badge, filterable under **All** or a dedicated **✨ AI Themes** filter chip, with quick **Edit** and **Delete** actions.

### Visual Identity & Layout

- **Aesthetic Direction**: Clean Material 3 studio surfaces synchronized with Emo Keys' active color palette, using high-contrast preview canvases so generated dark, pastel, and neon themes pop clearly.
- **Spatial & Accessibility Polish**:
  - Respects adaptive window widths (`widthIn(max = 600.dp)`), `enableEdgeToEdge()`, and `WindowInsets.safeDrawing`.
  - Every interactive button, chip, color swatch, and grid card maintains at least a `48.dp` touch target (`minimumInteractiveComponentSize`) and descriptive `testTag` + `contentDescription`.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Extend Existing Multi-Key Gemini Engine**
  - *Chosen Approach*: Route AI Theme generation and follow-up edits through the app's existing `GeminiConfig` + `GeminiCommandInterpreter` multi-key auto-router (using strict JSON generation config and domain schema prompting).
  - *Why*: Preserves compatibility with users' existing configured API keys, quota-cooldown rotation, and diagnostic tooling across Assistant, Auto-Reply, and Typo Fix without splitting AI credentials.
  - *Alternatives Considered*: Adding a separate Gemini client or hardcoded mock themes (rejected to avoid duplicate credential flows and preserve genuine AI generation).

- **Decision 2: Procedural Canvas Wallpapers + JSON Theme Tokens**
  - *Chosen Approach*: Represent wallpapers, animations, colors, icons, and layout presets as lightweight structured JSON specs drawn at runtime on Android `Canvas`.
  - *Why*: Instant generation (~1–2s), tiny storage footprint (kilobytes per saved theme), zero APK bloat, buttery smooth animation loops, and instant edits when tweaking a slider or follow-up prompt without regenerating pixels.
  - *Alternatives Considered*: Downloading/generating large raster bitmaps per edit (slower latency, high storage use, harder to recolor dynamically).

- **Decision 3: Multi-Theme Persistence Unified with `ThemeStore`**
  - *Chosen Approach*: Store saved AI themes in a dedicated JSON list inside the shared keyboard preferences (`"bk"`) alongside a lightweight `AiThemeRegistry`, allowing `ThemeStore.resolve()` and `Themes` lookups to resolve both built-in themes and `ai_<id>` custom themes seamlessly across the app and IME service.
  - *Why*: Both the Compose app and background `BanglaIME` service immediately share saved AI themes without IPC delays or database migrations.
  - *Alternatives Considered*: Room database migration (unnecessary overhead for compact theme configs that the IME `InputMethodService` needs synchronously on boot/draw).

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### System & Component Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│                         Entry & Studio UI                            │
│  [Themes Tab Card & 2-Col Grid] ◄── [Keyboard Tool Drawer "AI Theme"]│
│               │                                                      │
│               ▼                                                      │
│   ┌───────────────────────────────────────────────────────────────┐  │
│   │                 AI Theme Generator Studio                     │  │
│   │  Prompt Input + Starter Chips + Follow-up "AI Refine" Bar     │  │
│   │  Live Interactive Keyboard Preview (60fps Procedural Canvas)  │  │
│   │  Manual Studio (Colors, Style, Effects, Wallpaper, Layout)    │  │
│   └───────────────────────────────┬───────────────────────────────┘  │
└───────────────────────────────────┼──────────────────────────────────┘
                                    │
          Generate / Edit Spec      ▼      Apply / Save / Delete
┌───────────────────────────────────┴──────────────────────────────────┐
│                     AI Design Engine & Store                         │
│  [Gemini Theme Designer] ──► Validated JSON Spec + Contrast Guard    │
│  [Saved AI Theme Store]  ──► Shared Prefs ("bk") + Active Selection  │
└───────────────────────────────────┬──────────────────────────────────┘
                                    │
             Reads Synchronously    ▼
┌──────────────────────────────────────────────────────────────────────┐
│                   Keyboard & Preview Rendering                       │
│  [ThemeStore.resolve] ──► [KeyboardView] & [EmojiPanelView]          │
│     ├─ Procedural Wallpaper Canvas Engine (Patterns & Motion)        │
│     ├─ KeyStyle & Press Effect Renderer (Colors, Geometry, Sparks)   │
│     └─ Quick-Strip Icon Styling & Keyboard Sizing Overrides          │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **`AiWallpaperSpec`**: Pattern type (`NONE`, `AURORA_WAVES`, `NEON_GRID`, `STARFIELD`, `FLOATING_BOKEH`, `SAKURA_PETALS`, `MATRIX_RAIN`, `EMO_HALO`), primary/secondary colors, particle/layer density (`0.2f..1.0f`), animation speed (`0.0f..1.5f`), glow intensity.
- **`AiLayoutSpec`**: Optional height percentage (`85..125`), spacing mode (`COMPACT`, `BALANCED`, `SPACIOUS`), icon scale (`85..125`), label scale (`85..125`), and `applyLayout` flag so layout changes are explicit and reversible.
- **`AiGeneratedTheme`**: Unique ID (`ai_<uuid>`), display name, emoji, user prompt summary, full `KeyboardTheme` visual palette & `KeyStyle` parameters, `KeyEffects.Kind` press animation, `AiWallpaperSpec`, optional paired `EmoForm`, icon/strip accent configuration, `AiLayoutSpec`, and timestamps.
- **Validation & Safety Rules**: Every AI-returned hex color is validated/parsed safely, text/key contrast is automatically clamped if illegible, and invalid/transient network errors surface cleanly in the Studio UI with retry feedback.

### Interactive Component & State Mapping

- **Prompt & Mood Chips → Loading State → Preview**: Submitting a prompt calls the Gemini Theme Designer off the main thread via the multi-key router; while generating, buttons disable cleanly and display active progress without blocking keyboard preview scrolling.
- **Follow-up AI Refine**: Passes the current `AiGeneratedTheme` JSON + user edit instruction to Gemini so refinements preserve existing colors/wallpapers/styles unless asked to change them.
- **Manual Studio Controls**: Every slider, swatch, or chip mutates the working draft spec in real time, immediately refreshing the embedded live keyboard preview.
- **Save & Grid Sync**: Saving writes to the persistent AI theme list, triggers `ThemeStore.setSelectedId(ctx, saved.id)` (plus optional layout/EMO updates), refreshes `AppAppearancePrefs`, and updates both the 2-column grid and active IME surface immediately.
