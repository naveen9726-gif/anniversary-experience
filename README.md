# Royal South Indian Digital Wedding Invitation — Commercial Demo Template

A luxurious, cinematic, mobile-first **South Indian Telugu digital wedding invitation website** built with **HTML5, CSS3, Vanilla JavaScript, and GSAP + ScrollTrigger**. Designed as a reusable zero-backend commercial template ready to deploy on **Vercel**, **Netlify**, or **Cloudflare Pages**.

## Highlights & Experience Flow

1. **Opening Royal Carved Wooden Doors**  
   Full-screen symmetrical Dravidian rosewood & antique-gold carved double doors featuring *"Together with our families"*, golden mandala monogram (`A & S`), *"You are cordially invited"*, and **Open Invitation**. Tapping rings a resonant brass temple bell, bursts golden particles & flower petals, swings both doors outward in 3D perspective to reveal a glowing golden wedding mandap, begins soft instrumental Indian wedding music (Raga Mohanam flute & tanpura), and transitions seamlessly into the invitation.
2. **Main Wedding Announcement (Hero)**  
   Full-screen heritage courtyard couple photograph with staggered calligraphy reveals (*"Two hearts. Two families. One beautiful beginning."*, **Arjun & Sravani**, 14 February 2027, Vijayawada, Andhra Pradesh), golden borders, subtle floating petals, and scroll indicator.
3. **Divine Blessings**  
   Sacred Lord Ganesha illustration framed by softly flickering brass *kuthuvilakku* lamps and proper Telugu typography (`శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు`).
4. **Meet the Bride & Groom**  
   Ornamental golden arch portrait frames for **Arjun Varma** and **Sravani Rao**. On scroll, the groom glides in from the left, the bride from the right, and the golden union crest blooms between them.
5. **Meet Our Families**  
   Warm editorial non-card sections introducing **The Varma Family** and **The Rao Family** with heirloom crest folios (ready to swap for real family photographs), parents' names, and heartfelt invitation notes.
6. **Our Beautiful Moments (Gallery + Swipe Lightbox)**  
   Six-item editorial gallery with subtle scroll parallax and a full-screen lightbox supporting touch swipe, keyboard navigation (`←`, `→`, `Esc`), captions, and slide counters.
7. **Wedding Celebrations (Themed Vertical Timeline)**  
   Five distinct ceremonies connected by a scroll-drawing golden spine:
   - **Haldi Ceremony** (12 Feb 2027 | 10:00 AM) — Turmeric yellow & marigolds
   - **Mehendi Ceremony** (12 Feb 2027 | 5:00 PM) — Emerald green & henna motifs
   - **Sangeet Night** (13 Feb 2027 | 7:00 PM) — Royal plum purple & golden lighting
   - **Wedding Ceremony** (14 Feb 2027 | 10:30 AM) — Royal maroon, jasmine garlands & temple gold
   - **Reception** (14 Feb 2027 | 7:00 PM) — Ivory & antique gold
8. **Live Wedding Countdown (IST)**  
   Real-time Indian Standard Time (`+05:30`) countdown inside ornamental frames with graceful post-wedding completion handling.
9. **Wedding Venue**  
   **Grand Royal Convention Hall**, Vijayawada, Andhra Pradesh, with **Get Directions** (marked demo Google Maps destination), **Add to Calendar** (downloads a real `.ics` file), and **Share Invitation** (native Web Share API with copy-link fallback).
10. **Traditional Printable Wedding Card & Envelope**  
    Maroon & gold envelope with embossed wax seal that opens smoothly on scroll or tap to reveal the invitation card. Includes **Download Wedding Card** (generates and downloads a real **1400×1960 high-resolution printable PNG** directly from `config.js`) and **Share on WhatsApp**.
11. **Grand Finale**  
    Romantic closing view beneath glowing diyas and drifting petals with *"Your presence will make our celebration complete."*, *"With love, Arjun & Sravani"*, and a **Replay Invitation** button.

## Project Structure

```text
├── index.html          # Semantic HTML5 layout, Open Graph tags, Google Fonts & Telugu script
├── style.css           # Royal maroon/gold/ivory/emerald theme, 3D doors & responsive layout
├── script.js           # Config hydration, GSAP choreography, audio synth, lightbox, ICS & PNG card export
├── config.js           # Centralized customer customization configuration
├── README.md           # Documentation & white-label guide
└── assets/
    ├── images/         # Couple portraits, gallery photos, mandap, Ganesha, event vignettes, venue & doors
    ├── audio/          # Optional drop-in MP3 files (bell & instrumental wedding music)
    ├── videos/         # Optional video assets (contains union-preview.mp4)
    └── cards/          # Optional prebuilt printable PDF/PNG/SVG wedding card
```

## Customizing for a New Customer

Almost every detail can be updated **without touching `index.html`, `style.css`, or `script.js`**:

1. **Edit `config.js`** (`window.WEDDING_CONFIG`):
   - `theme`: Override `maroon`, `gold`, `ivory`, `emerald`, and text tones.
   - `couple`: Names, monogram, parents' lines, `weddingDateISO` (include `+05:30` for IST), display date, time, and city.
   - `opening`, `hero`, `blessings`, `coupleSection`, `families`: Text messages and image paths.
   - `gallery.items`: Add, remove, or reorder the 6 photographs with captions and categories.
   - `events.items`: Modify ceremony names, dates, times, dress codes, venue spaces, and `theme` (`haldi`, `mehendi`, `sangeet`, `wedding`, `reception`).
   - `venue`: Replace `mapsUrl` with the customer's exact Google Maps link and set `mapsIsDemo: false` to hide the demo disclaimer note.
   - `weddingCard`: Leave `usePrebuiltFile: false` for automatic high-res PNG generation from `config.js`, OR set `usePrebuiltFile: true` and point `prebuiltFile` to a custom PDF/PNG inside `assets/cards/`.
   - `audio`: Leave `bellSrc: null` and `musicSrc: null` to use the built-in Web Audio API temple bell + Raga Mohanam instrumental synthesizer, OR drop royalty-free MP3 files in `assets/audio/` and reference them here.
2. **Replace Sample Assets**:
   - Swap `assets/images/groom-family-folio.svg` and `bride-family-folio.svg` with real family photographs (4:3 ratio recommended).
   - Swap `assets/images/event-*.svg`, `venue-hall.svg`, `mandap-reveal.svg`, `ganesha-blessing.svg`, or `royal-door-panel.svg` with customer photography/artwork as desired.
   - Replace `assets/images/hero-couple.jpg`, `groom-portrait.jpg`, `bride-portrait.jpg`, and `gallery-2-engagement.jpg` with the couple's actual photos.
3. **Update Open Graph Tags in `index.html`** (for WhatsApp previews):  
   WhatsApp link crawlers do not run JavaScript, so update the static `<meta property="og:title">`, `<meta property="og:description">`, and `<meta property="og:image">` (use an absolute HTTPS URL once deployed) for each customer.

## Local Preview

Serve the folder over HTTP (avoid `file://` for optimal font/audio/canvas export behavior):

```bash
# Node.js
npx serve .

# Python
python -m http.server 8000
```

## Deploying (Zero Backend)

- **Vercel**: Import the repo with Framework Preset *Other*, blank build command, and output directory `.`.
- **Netlify**: Drag-and-drop the folder or connect the repo with publish directory `.`.
- **Cloudflare Pages**: Connect the repo with no build command and output directory `.`.

## Accessibility & Performance

- Mobile-first responsive CSS with zero horizontal scrolling (`overflow-x: clip`).
- Lazy loading and async decoding on below-the-fold images.
- Full support for `prefers-reduced-motion`.
- Keyboard-accessible lightbox and envelope controls.
- Graceful CSS/JS fallbacks if GSAP CDN is unavailable.
