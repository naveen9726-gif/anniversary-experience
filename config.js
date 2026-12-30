/**
 * ============================================================================
 *  CENTRALIZED WEDDING CONFIGURATION
 *  Royal South Indian Digital Wedding Invitation — Commercial Demo Template
 * ============================================================================
 *  To customize this invitation for a new couple:
 *    1. Update the values inside `window.WEDDING_CONFIG` below.
 *    2. Replace images inside `assets/images/`, audio inside `assets/audio/`,
 *       optional videos inside `assets/videos/`, and optional printable card
 *       inside `assets/cards/`.
 *    3. Update the static Open Graph tags in `index.html` for WhatsApp link
 *       previews (WhatsApp crawlers do not execute JavaScript).
 *
 *  No edits to `script.js` or `style.css` are required.
 * ============================================================================
 */

window.WEDDING_CONFIG = {
  /* --------------------------------------------------------------------------
   * 1. Theme Palette (applied to CSS custom properties at runtime)
   * ------------------------------------------------------------------------ */
  theme: {
    maroon: '#650D1B',
    maroonDeep: '#3E0610',
    gold: '#D4AF37',
    goldLight: '#F0D887',
    goldDark: '#9D7B1D',
    ivory: '#FFF8E7',
    ivoryWarm: '#F6EBD1',
    emerald: '#12372A',
    emeraldLight: '#1E5240',
    ink: '#2B1418',
    inkMuted: '#634147'
  },

  /* --------------------------------------------------------------------------
   * 2. Couple & Ceremony Core Details
   * ------------------------------------------------------------------------ */
  couple: {
    groomShort: 'Arjun',
    brideShort: 'Sravani',
    groomFull: 'Arjun Varma',
    brideFull: 'Sravani Rao',
    monogram: 'A & S',
    displayNames: 'Arjun & Sravani',
    groomRelationLine: 'Son of Mr. Srinivas Varma & Mrs. Lakshmi Varma',
    brideRelationLine: 'Daughter of Mr. Ramesh Rao & Mrs. Padma Rao',
    groomIntro: 'Grounded in tradition with a quiet warmth and laughter that lights up every room.',
    brideIntro: 'Graceful, kind-hearted, and radiant — bringing joy and melody to every gathering.',
    /**
     * Exact wedding muhurtham in Indian Standard Time (+05:30).
     * Used by the live countdown timer and "Add to Calendar" export.
     */
    weddingDateISO: '2027-02-14T10:30:00+05:30',
    timezone: 'Asia/Kolkata',
    weddingDateLabel: '14 February 2027',
    weddingTimeLabel: '10:30 AM IST (Muhurtham)',
    cityLabel: 'Vijayawada, Andhra Pradesh',
    unionQuote: 'Two souls chosen by destiny, blessed by tradition, united forever.'
  },

  /* --------------------------------------------------------------------------
   * 3. Opening Cinematic Experience (Royal Doors)
   * ------------------------------------------------------------------------ */
  opening: {
    topLine: 'Together with our families',
    monogram: 'A & S',
    bottomLine: 'You are cordially invited',
    buttonLabel: 'Open Invitation',
    doorPanelImage: 'assets/images/royal-door-panel.svg',
    mandapRevealImage: 'assets/images/mandap-reveal.svg'
  },

  /* --------------------------------------------------------------------------
   * 4. Main Wedding Announcement (Hero)
   * ------------------------------------------------------------------------ */
  hero: {
    tagline: 'Two hearts. Two families. One beautiful beginning.',
    coupleTitle: 'Arjun & Sravani',
    dateText: '14 February 2027',
    locationText: 'Vijayawada, Andhra Pradesh',
    image: 'assets/images/hero-couple.jpg',
    scrollHint: 'Scroll to celebrate'
  },

  /* --------------------------------------------------------------------------
   * 5. Divine Blessings
   * ------------------------------------------------------------------------ */
  blessings: {
    teluguHeading: 'శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు',
    message:
      'With the blessings of the Almighty and our beloved elders, we invite you to celebrate the beginning of our new journey.',
    subNote: 'Subhamastu · May every step ahead be auspicious',
    ganeshaImage: 'assets/images/ganesha-blessing.svg',
    sacredUnionAccent: 'assets/images/sacred-union.png'
  },

  /* --------------------------------------------------------------------------
   * 6. Meet the Bride & Groom
   * ------------------------------------------------------------------------ */
  coupleSection: {
    eyebrow: 'The Wedding Couple',
    title: 'Meet the Bride & Groom',
    groomLabel: 'The Groom',
    brideLabel: 'The Bride',
    groomImage: 'assets/images/groom-portrait.jpg',
    brideImage: 'assets/images/bride-portrait.jpg',
    transitionLine: 'Two journeys converging into one eternal bond'
  },

  /* --------------------------------------------------------------------------
   * 7. Meet Our Families
   * ------------------------------------------------------------------------ */
  families: {
    eyebrow: 'With Love & Gratitude',
    title: 'Meet Our Families',
    subtitle: 'A wedding is not only the union of two souls, but the coming together of two loving families.',
    groomFamily: {
      sideLabel: "The Groom's Family",
      familyName: 'The Varma Family',
      parents: 'Mr. Srinivas Varma & Mrs. Lakshmi Varma',
      message:
        'With overflowing hearts and gratitude, we warmly welcome Sravani into our home and invite you to shower our children with your blessings as they begin this sacred chapter together.',
      image: 'assets/images/groom-family-folio.svg',
      hostedBy: 'Vijayawada · Andhra Pradesh'
    },
    brideFamily: {
      sideLabel: "The Bride's Family",
      familyName: 'The Rao Family',
      parents: 'Mr. Ramesh Rao & Mrs. Padma Rao',
      message:
        'Nothing brings greater joy than seeing our cherished daughter step into a lifetime of love with Arjun. Your gracious presence and blessings will make this celebration truly unforgettable.',
      image: 'assets/images/bride-family-folio.svg',
      hostedBy: 'Vijayawada · Andhra Pradesh'
    }
  },

  /* --------------------------------------------------------------------------
   * 8. Our Beautiful Moments (6-Photo Editorial Gallery + Lightbox)
   * ------------------------------------------------------------------------ */
  gallery: {
    eyebrow: 'Captured Forever',
    title: 'Our Beautiful Moments',
    subtitle: 'Quiet smiles, sacred vows, and sunlit afternoons on our road to forever.',
    items: [
      {
        src: 'assets/images/hero-couple.jpg',
        alt: 'Arjun and Sravani traditional portrait in a heritage palace courtyard',
        category: 'Traditional Portrait',
        caption: 'Grace carved in stone, love written in gold.',
        layout: 'wide'
      },
      {
        src: 'assets/images/gallery-2-engagement.jpg',
        alt: 'Engagement ring exchange close-up with henna hands and glowing diyas',
        category: 'Engagement Moment',
        caption: 'The promise of forever, sealed in a quiet heartbeat.',
        layout: 'wide'
      },
      {
        src: 'assets/images/groom-portrait.jpg',
        alt: 'Portrait of groom Arjun Varma in a sunlit heritage corridor',
        category: 'The Groom',
        caption: 'Warmth, tradition, and a quiet smile awaiting forever.',
        layout: 'tall'
      },
      {
        src: 'assets/images/bride-portrait.jpg',
        alt: 'Portrait of bride Sravani Rao in maroon Kanjeevaram silk and jasmine',
        category: 'The Bride',
        caption: 'Adorned in crimson silk, temple gold, and blooming jasmine.',
        layout: 'tall'
      },
      {
        src: 'assets/images/sacred-union.png',
        alt: 'Traditional wedding illustration of knotted silk dupattas and brass bells',
        category: 'Sacred Union',
        caption: 'Two hearts knotted gently beneath auspicious temple bells.',
        layout: 'tall'
      },
      {
        src: 'assets/images/mandap-reveal.svg',
        alt: 'Golden decorated South Indian wedding mandap illustration',
        category: 'The Mandap',
        caption: 'Jasmine curtains, glowing lamps, and sacred golden dawn.',
        layout: 'wide'
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * 9. Wedding Celebrations (Vertical Themed Timeline)
   * ------------------------------------------------------------------------ */
  events: {
    eyebrow: 'The Festivities',
    title: 'Wedding Celebrations',
    subtitle: 'Three unforgettable days of tradition, music, color, and sacred blessings.',
    items: [
      {
        id: 'haldi',
        theme: 'haldi',
        name: 'Haldi Ceremony',
        date: '12 February 2027',
        time: '10:00 AM',
        isoStart: '2027-02-12T10:00:00+05:30',
        durationMinutes: 150,
        subtitle: 'Blessings in golden turmeric & sunlit marigolds',
        description:
          'An intimate morning ritual filled with warm laughter, aromatic turmeric, marigold showers, and traditional folk songs.',
        dressCode: 'Shades of Turmeric Yellow & Ivory',
        venueNote: 'Lotus Courtyard, Grand Royal Convention Hall',
        image: 'assets/images/event-haldi.svg'
      },
      {
        id: 'mehendi',
        theme: 'mehendi',
        name: 'Mehendi Ceremony',
        date: '12 February 2027',
        time: '5:00 PM',
        isoStart: '2027-02-12T17:00:00+05:30',
        durationMinutes: 180,
        subtitle: 'Emerald drapes, fragrant henna & evening melody',
        description:
          'Celebrate love adorned in intricate henna patterns amidst lush emerald hangings, jasmine garlands, and brass lanterns.',
        dressCode: 'Emerald Green, Teal & Festive Silk',
        venueNote: 'Garden Pavilion, Grand Royal Convention Hall',
        image: 'assets/images/event-mehendi.svg'
      },
      {
        id: 'sangeet',
        theme: 'sangeet',
        name: 'Sangeet Night',
        date: '13 February 2027',
        time: '7:00 PM',
        isoStart: '2027-02-13T19:00:00+05:30',
        durationMinutes: 240,
        subtitle: 'A shimmering night of music, dance & celebration',
        description:
          'Both families take the stage under warm purple and golden chandelier light for soulful performances and joyful dancing.',
        dressCode: 'Royal Plum, Gold & Cocktail Ethnic',
        venueNote: 'Darbar Ballroom, Grand Royal Convention Hall',
        image: 'assets/images/event-sangeet.svg'
      },
      {
        id: 'wedding',
        theme: 'wedding',
        name: 'Wedding Ceremony',
        date: '14 February 2027',
        time: '10:30 AM',
        isoStart: '2027-02-14T10:30:00+05:30',
        durationMinutes: 180,
        subtitle: 'Sacred Muhurtham beneath the golden temple mandap',
        description:
          'Witness the timeless Telugu wedding rituals — Jeelakarra Bellam, Mangalsutra Dharana, and Talambralu — surrounded by jasmine and nadaswaram melodies.',
        dressCode: 'Traditional Kanjeevaram Silk & Pattu Pancha',
        venueNote: 'Main Temple Mandap, Grand Royal Convention Hall',
        image: 'assets/images/event-wedding.svg'
      },
      {
        id: 'reception',
        theme: 'reception',
        name: 'Reception',
        date: '14 February 2027',
        time: '7:00 PM',
        isoStart: '2027-02-14T19:00:00+05:30',
        durationMinutes: 210,
        subtitle: 'An evening of ivory candlelight, blessings & grand feast',
        description:
          'Join the newlyweds for heartfelt congratulations, portraits, and an opulent traditional & royal banquet.',
        dressCode: 'Ivory, Champagne Gold & Formal Traditional',
        venueNote: 'Imperial Banquet Hall, Grand Royal Convention Hall',
        image: 'assets/images/event-reception.svg'
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * 10. Wedding Countdown (IST)
   * ------------------------------------------------------------------------ */
  countdown: {
    eyebrow: 'The Auspicious Moment',
    heading: 'Counting down to forever',
    subtext: '14 February 2027 · 10:30 AM IST · Vijayawada',
    completedTitle: 'The sacred celebration has begun',
    completedMessage:
      'Thank you for being a cherished part of Arjun & Sravani’s forever journey.'
  },

  /* --------------------------------------------------------------------------
   * 11. Wedding Venue & Actions
   * ------------------------------------------------------------------------ */
  venue: {
    eyebrow: 'Where We Gather',
    name: 'Grand Royal Convention Hall',
    city: 'Vijayawada, Andhra Pradesh',
    addressLine: 'MG Road Heritage Enclave, Vijayawada, Andhra Pradesh 520010 (Demo Address)',
    landmark: 'Opposite Krishna Riverfront Gardens · Valet parking available',
    image: 'assets/images/venue-hall.svg',
    /**
     * Clearly marked demo Google Maps destination.
     * Replace with the customer's exact Google Maps place URL before publishing.
     */
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Vijayawada+Andhra+Pradesh+India',
    mapsIsDemo: true,
    mapsDemoNotice: 'Demo destination: points to Vijayawada, Andhra Pradesh until the final venue pin is configured.',
    calendarTitle: 'Wedding of Arjun & Sravani',
    calendarDescription:
      'You are warmly invited to the wedding ceremony of Arjun Varma & Sravani Rao. Muhurtham at 10:30 AM IST, followed by traditional feast.',
    calendarLocation: 'Grand Royal Convention Hall, Vijayawada, Andhra Pradesh',
    shareTitle: 'Arjun & Sravani — Wedding Invitation',
    shareText:
      'With the blessings of our families, you are cordially invited to celebrate the wedding of Arjun & Sravani on 14 February 2027 in Vijayawada.'
  },

  /* --------------------------------------------------------------------------
   * 12. Traditional Printable Wedding Card
   * ------------------------------------------------------------------------ */
  weddingCard: {
    eyebrow: 'A Keepsake Invitation',
    title: 'Traditional Wedding Card',
    envelopePrompt: 'Scroll gently or tap the golden seal to unveil the invitation card',
    headingTelugu: 'శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు',
    cardIntro: 'Cordially invite your gracious presence and blessings on the auspicious occasion of the marriage of',
    /**
     * Path to a pre-designed customer PDF or high-res PNG inside `assets/cards/`.
     * Leave `usePrebuiltFile: false` to dynamically render & download a crisp
     * 1400×2000 printable PNG card straight from the details in this config.js!
     * Set `usePrebuiltFile: true` and provide `prebuiltFile` to download your
     * custom designer PDF/PNG directly.
     */
    usePrebuiltFile: false,
    prebuiltFile: 'assets/cards/arjun-sravani-wedding-card.svg',
    downloadFilename: 'Arjun-and-Sravani-Wedding-Invitation.png',
    downloadLabel: 'Download Wedding Card',
    whatsappLabel: 'Share on WhatsApp',
    whatsappMessage:
      'With the blessings of our elders, you are cordially invited to the wedding of Arjun Varma & Sravani Rao on 14 February 2027 at Grand Royal Convention Hall, Vijayawada. View our digital invitation:'
  },

  /* --------------------------------------------------------------------------
   * 13. Grand Finale
   * ------------------------------------------------------------------------ */
  finale: {
    image: 'assets/images/hero-couple.jpg',
    message: 'Your presence will make our celebration complete.',
    signOff: 'With love, Arjun & Sravani',
    subDate: '14 February 2027 · Vijayawada',
    replayLabel: 'Replay Invitation'
  },

  /* --------------------------------------------------------------------------
   * 14. Audio Settings
   * ------------------------------------------------------------------------ */
  audio: {
    /**
     * Optional local audio assets inside `assets/audio/`.
     * When left `null`, the site uses a carefully crafted Web Audio API
     * synthesizer that produces:
     *   - A resonant traditional brass temple bell upon opening the doors
     *   - Soft ambient Indian instrumental wedding music (tanpura drone +
     *     gentle flute/veena melody in auspicious Raga Mohanam)
     * To use recorded royalty-free MP3 tracks instead, place them in
     * `assets/audio/` and set their paths below.
     */
    bellSrc: null,      // e.g. 'assets/audio/temple-bell.mp3'
    musicSrc: null,     // e.g. 'assets/audio/wedding-flute-veena.mp3'
    volume: 0.42,
    startAfterOpen: true
  },

  /* --------------------------------------------------------------------------
   * 15. Optional Video Background / Reel (for commercial upgrades)
   * ------------------------------------------------------------------------ */
  videos: {
    unionPreview: 'assets/videos/union-preview.mp4'
  }
};
