# Interactive Indian Wedding Anniversary Experience

A mobile-first, heirloom-inspired Indian wedding anniversary storybook built with **HTML5, CSS3, HTML Canvas, and Vanilla JavaScript**. Designed for zero-dependency static hosting on **Vercel**.

## Features & Scene Flow

1. **Scene One — The Union of Two Souls**  
   Full-portrait 9:16 presentation of the supplied wedding illustration with a pulsing antique-gold glow at the gap between the hands and an understated tap prompt below the knotted garments. Tapping hides the prompt and seamlessly transitions into the supplied 1080p hand-joining video (`playsinline`, no native controls, no loop, double-tap protected).
2. **Scene Two — Grand Diwali-Style Fireworks Celebration**  
   High-DPI HTML Canvas celebration featuring multi-wave rockets, golden chrysanthemum bursts, brocade crowns, double-ring peonies, emerald/crimson/amethyst/ivory shells, secondary crackling bursts, and flanking golden *anar* fountains (~6.2s). Includes adaptive DPR/particle caps, reduced-motion support, and graceful transition into the wedding photograph.
3. **Scene Three — Where It All Began**  
   Gradual album-style reveal of the couple's wedding photograph inside an antique gold frame, paired with *"Seven steps. Two souls. One lifetime."*, names, date, location, and *"Discover Our Journey"*.
4. **Scene Four — Chapters of Their Married Life**  
   Displays **one milestone folio card at a time** with horizontal touch swipe, previous/next controls, dot indicators, and a full-screen interactive memory view with unique animations:
   - *Our Little Blessing* (`cradle`) — gentle rocking cradle & golden light reveal
   - *Our Dream Home* (`doors`) — 3D double wooden doors parting open with marigold toran
   - *Our First Ride* (`reveal`) — warm diagonal headlight sweep reveal
   - *Countless Little Memories* (`album`) — multi-photo keepsake album viewer
   - Supports unlimited custom enabled/disabled milestones via `config.js`
5. **Scene Five — Every Second, Together**  
   Timezone- and leap-year-accurate **cumulative** elapsed counters (total completed calendar years & months, plus total elapsed days, hours, minutes, and live-ticking seconds) presented as an emotional serif ledger.
6. **Scene Six — A Letter From the Heart**  
   Ivory envelope with embossed deep-red wax seal featuring the couple's initials. Tapping releases the seal, folds open the flap, drifts gentle golden motes & jasmine petals, reveals the personalized letter, and provides **Replay Our Story** and **Share on WhatsApp** buttons.

## Folder Structure

```text
├── index.html      # Semantic HTML5 shell & editorial serif typography
├── style.css       # Master ivory/gold/crimson theme & scene animations
├── config.js       # Centralized celebrationConfig & ASSET_MANIFEST
├── fireworks.js    # Canvas Diwali fireworks engine + ambient letter particles
├── script.js       # Scene state machine, video sync, counter, milestones & letter
├── README.md       # Documentation
└── assets/
    ├── Gemini_Generated_Image_ff5674af14635a3d.png                # Supplied (1512×2688, 9:16)
    └── Animating_wedding_illustration_h…_c3f9d934_1080p.mp4       # Supplied (1080×1920, 4.011s)
```

## Running Locally

Because the experience loads media assets and optional images cleanly over HTTP, serve the folder with any static server (do not rely on `file://` for mobile/video testing):

```bash
# Option 1: Node.js
npx serve .

# Option 2: Python
python -m http.server 8000
```

Then open `http://localhost:3000` (or `http://localhost:8000`) in your browser.

## Personalizing for Another Couple

Edit **`config.js`** — all couple-specific content lives inside `window.celebrationConfig`:

- `couple.brideName`, `couple.groomName`, `couple.initials`
- `couple.weddingDateTime` (ISO local wall-clock time, e.g. `'2001-11-25T10:30:00'`)
- `couple.timezone` (IANA timezone, e.g. `'Asia/Kolkata'`)
- `couple.weddingDateLabel` & `couple.weddingLocation` (leave empty to hide location)
- `opening.fireworksTriggerSeconds` (set to a timestamp in seconds to ignite fireworks right as the hands touch, or `null` to trigger on the video's `ended` event)
- `fireworks.durationMs` (recommended `5000`–`7000`)
- `letter.greeting`, `letter.paragraphs`, `letter.signOff`, `letter.anniversaryGreeting`
- `share.message` (WhatsApp share copy; the deployed URL is appended automatically)
- `showPlaceholderHints` (set to `false` before publishing if any optional photo is omitted)

### Optional Audio

No audio files are fabricated. If you add real audio files to `assets/` (e.g. `assets/fireworks-crackers.mp3`), configure `audio.fireworksSrc` in `config.js`. The supplied opening video's embedded audio track plays after the visitor taps (with a mute toggle in the top-right corner).

## Adding or Replacing Photographs & Illustrations

Drop your files directly into `assets/` using the recommended filenames below (no HTML/JS edits required; missing files gracefully display heirloom ivory placeholder plates):

| File | Purpose |
| --- | --- |
| `wedding-photo.webp` | Couple's wedding portrait (4:5 portrait recommended) |
| `wedding-frame.webp` | Optional transparent antique gold frame overlay |
| `baby-cradle.webp` | Flower-decorated traditional Indian baby cradle illustration |
| `child-photo.webp` | Child or family welcome photograph |
| `home-door.webp` | Traditional wooden doors with mango leaves & marigolds |
| `home-photo.webp` | Home or housewarming celebration photograph |
| `first-vehicle.webp` | Decorated family car or bike illustration |
| `vehicle-photo.webp` | Couple with their first vehicle |
| `family-photo.webp` | Family memories photo (*Countless Little Memories*) |
| `lifetime.webp` | Optional background illustration for Scene 5 |
| `couple-photo.webp` | Current couple portrait for Scene 5 background / album |
| `letter.webp` | Optional floral paper accent for Scene 6 |

## Configuring Milestones

Inside `celebrationConfig.milestones`, add, reorder, or toggle items with `enabled: true | false`. Only enabled milestones are shown.

```js
{
  id: 'family-vacation',
  enabled: true,
  chapterLabel: 'Chapter V',
  title: 'Our First Holiday',
  date: '12 May 2016',
  shortDescription: 'Mountain air and endless chai.',
  message: 'Your personal story here...',
  illustration: 'assets/vacation-art.webp',
  photos: [
    { src: 'assets/vacation-1.webp', caption: 'Sunrise in Darjeeling' }
  ],
  tapHint: 'Tap to open this memory',
  animationType: 'fade' // 'cradle' | 'doors' | 'reveal' | 'album' | 'fade'
}
```

## Deploying to Vercel

1. Push this folder (including `assets/`) to a GitHub/GitLab/Bitbucket repository, **or** run `npx vercel` directly from the project folder.
2. In Vercel, keep defaults:
   - **Framework Preset:** Other
   - **Build Command:** *(leave empty)*
   - **Output Directory:** `.` (root)
3. Deploy. Vercel will serve the static experience globally over HTTPS, including the Unicode video filename (`%E2%80%A6`).
