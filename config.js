/**
 * Centralized Personalization Configuration
 * ----------------------------------------
 * Edit this file to customize the anniversary experience for any couple.
 * All sample names, dates, messages, and placeholder photo paths are
 * clearly marked for demonstration purposes.
 *
 * Existing verified assets in /assets:
 *   - Gemini_Generated_Image_ff5674af14635a3d.png (1512x2688, 9:16 portrait)
 *   - Animating_wedding_illustration_h…_c3f9d934_1080p.mp4 (1080x1920, 4.011s)
 */

window.ASSET_MANIFEST = {
  // Supplied & verified assets (do not rename without updating paths below)
  openingIllustration: {
    path: 'assets/Gemini_Generated_Image_ff5674af14635a3d.png',
    status: 'present',
    description: 'Initial 9:16 wedding illustration with hands reaching toward each other.'
  },
  openingVideo: {
    path: 'assets/Animating_wedding_illustration_h\u2026_c3f9d934_1080p.mp4',
    status: 'present',
    description: '1080p 9:16 animated video (4.011s) showing the hands gradually joining.'
  },

  // Recommended additional assets (graceful heirloom placeholders shown until supplied)
  weddingPhoto: { path: 'assets/wedding-photo.webp', status: 'optional', description: "Couple's wedding photograph (portrait or 4:5 recommended)." },
  weddingFrame: { path: 'assets/wedding-frame.webp', status: 'optional', description: 'Optional transparent antique gold ornamental frame overlay.' },
  babyCradle: { path: 'assets/baby-cradle.webp', status: 'optional', description: 'Illustration of a flower-decorated traditional Indian baby cradle.' },
  childPhoto: { path: 'assets/child-photo.webp', status: 'optional', description: 'Photograph of the child or family welcome moment.' },
  homeDoor: { path: 'assets/home-door.webp', status: 'optional', description: 'Illustration of traditional wooden doors with mango leaves & marigolds.' },
  homePhoto: { path: 'assets/home-photo.webp', status: 'optional', description: 'Photograph of the home or housewarming celebration.' },
  firstVehicle: { path: 'assets/first-vehicle.webp', status: 'optional', description: 'Illustration of a decorated family car or bike.' },
  vehiclePhoto: { path: 'assets/vehicle-photo.webp', status: 'optional', description: 'Photograph of the couple with their first vehicle.' },
  familyPhoto: { path: 'assets/family-photo.webp', status: 'optional', description: 'Family memories photograph (used in Countless Little Memories).' },
  lifetime: { path: 'assets/lifetime.webp', status: 'optional', description: 'Optional background illustration for the time-together counter.' },
  couplePhoto: { path: 'assets/couple-photo.webp', status: 'optional', description: 'Current portrait of the couple for the counter background.' },
  letterArt: { path: 'assets/letter.webp', status: 'optional', description: 'Optional floral paper/envelope art accent for the final letter.' }
};

window.celebrationConfig = {
  // --- Show gentle filename hints inside missing-photo heirloom plates ---
  // Set to false before publishing if any optional photo is still omitted.
  showPlaceholderHints: true,

  // --- Sample Couple Details (replace with actual couple information) ---
  couple: {
    brideName: 'Meera',          // Sample name
    groomName: 'Arjun',          // Sample name
    initials: 'M & A',           // Displayed on the wax seal (auto-derived if blank)
    weddingDateTime: '2001-11-25T10:30:00', // Local wall-clock time in `timezone` below (ISO without offset)
    timezone: 'Asia/Kolkata',    // IANA timezone for anniversary boundary accuracy
    weddingDateLabel: '25 November 2001',
    weddingLocation: 'Jaipur, Rajasthan'    // Leave empty '' to hide location
  },

  // --- Scene 1: Opening Union ---
  opening: {
    illustration: 'assets/Gemini_Generated_Image_ff5674af14635a3d.png',
    video: 'assets/Animating_wedding_illustration_h\u2026_c3f9d934_1080p.mp4',
    // Time (in seconds) into the 4.011s video when the hands join and fireworks ignite.
    // Set to null to trigger fireworks strictly on the video `ended` event.
    // Adjusted during visual inspection of the video frames.
    fireworksTriggerSeconds: null,
    promptTop: 'Every beautiful journey begins with a moment...',
    promptAction: 'Tap to unite two souls',
    // Normalized coordinates of the gap between the bride's and groom's hands
    glowAnchor: { x: 50, y: 39.2 }
  },

  // --- Scene 2: Fireworks Celebration ---
  fireworks: {
    durationMs: 6200,            // Total celebration duration (recommended 5000–7000ms)
    revealStartsAtRatio: 0.76    // Begin revealing wedding photo beneath dying sparks at ~76%
  },

  // --- Optional Audio Settings ---
  // Only add a real file path that exists in /assets. Leave null to avoid broken requests.
  audio: {
    enabledByDefault: true,      // Video's own embedded audio track plays after tap unless muted
    fireworksSrc: null,          // e.g. 'assets/fireworks-crackers.mp3' (not supplied)
    ambientSrc: null             // e.g. 'assets/shehnai-soft.mp3' (not supplied)
  },

  // --- Scene 3: Where It All Began ---
  wedding: {
    photo: 'assets/wedding-photo.webp',
    frameOverlay: 'assets/wedding-frame.webp',
    quote: ['Seven steps.', 'Two souls.', 'One lifetime.'],
    buttonLabel: 'Discover Our Journey'
  },

  // --- Scene 4: Chapters of Married Life ---
  // Only milestones with `enabled: true` appear. Reorder or add new entries freely.
  // Supported animationType values: 'cradle' | 'doors' | 'reveal' | 'album' | 'fade'
  milestones: [
    {
      id: 'little-blessing',
      enabled: true,
      chapterLabel: 'Chapter I',
      title: 'Our Little Blessing',
      date: '14 August 2004',
      shortDescription: 'The day our home learned the sweetest new melody.',
      message: 'When little Aarav arrived in our arms, our world grew infinitely softer, brighter, and fuller. Every sleepless night turned into a story we still smile about.',
      subjectName: 'Aarav',
      illustration: 'assets/baby-cradle.webp',
      photos: [
        { src: 'assets/child-photo.webp', caption: 'Our precious little blessing — Aarav' }
      ],
      tapHint: 'Tap to gently rock the cradle',
      animationType: 'cradle'
    },
    {
      id: 'dream-home',
      enabled: true,
      chapterLabel: 'Chapter II',
      title: 'Our Dream Home',
      date: '18 October 2009',
      shortDescription: 'Mango leaves on the doorway, warmth in every corner.',
      message: 'Brick by brick and prayer by prayer, we built more than a house. We built a sanctuary of morning chai, festive diyas, and laughter echoing through the courtyard.',
      illustration: 'assets/home-door.webp',
      photos: [
        { src: 'assets/home-photo.webp', caption: 'Griha Pravesh — the doors to our forever home' }
      ],
      tapHint: 'Tap to open the doors',
      animationType: 'doors'
    },
    {
      id: 'first-ride',
      enabled: true,
      chapterLabel: 'Chapter III',
      title: 'Our First Ride',
      date: '22 March 2012',
      shortDescription: 'Marigold garlands, open windows, and endless highways.',
      message: 'Adorned with marigold garlands and a fresh vermilion swastik, our first family car carried us through monsoon drives, weekend temples, and countless road-trip songs.',
      illustration: 'assets/first-vehicle.webp',
      photos: [
        { src: 'assets/vehicle-photo.webp', caption: 'First drive home after the puja' }
      ],
      tapHint: 'Tap to reveal our first ride',
      animationType: 'reveal'
    },
    {
      id: 'little-memories',
      enabled: true,
      chapterLabel: 'Chapter IV',
      title: 'Countless Little Memories',
      date: 'Through Every Season',
      shortDescription: 'Festivals, quiet evenings, journeys, and shared laughter.',
      message: 'Between the grand milestones lived a thousand smaller miracles — Diwali balconies glowing with diyas, unexpected rains, family reunions, and hands held tightly through every season.',
      illustration: 'assets/family-photo.webp',
      photos: [
        { src: 'assets/family-photo.webp', caption: 'Diwali evenings and family laughter' },
        { src: 'assets/couple-photo.webp', caption: 'Quiet walks, still side by side' },
        { src: 'assets/wedding-photo.webp', caption: 'Where every chapter first began' }
      ],
      tapHint: 'Tap to open the memory album',
      animationType: 'album'
    },
    // Example custom milestone (disabled by default — set enabled: true to include)
    {
      id: 'first-anniversary',
      enabled: false,
      chapterLabel: 'Chapter V',
      title: 'Our First Anniversary',
      date: '25 November 2002',
      shortDescription: 'A year of learning the rhythm of one shared life.',
      message: 'One full turn of the seasons later, we discovered that home was never a place — it was wherever the other was standing.',
      illustration: 'assets/couple-photo.webp',
      photos: [
        { src: 'assets/couple-photo.webp', caption: 'Celebrating our very first year' }
      ],
      tapHint: 'Tap to open this memory',
      animationType: 'fade'
    }
  ],

  // --- Scene 5: Cumulative Time Together ---
  counter: {
    heading: 'Every Second, Together',
    backgroundCouplePhoto: 'assets/couple-photo.webp',
    backgroundArt: 'assets/lifetime.webp',
    closingLine: 'And after all this time, our story is still being written...',
    buttonLabel: 'One Last Surprise'
  },

  // --- Scene 6: Letter From the Heart ---
  letter: {
    envelopePrompt: 'A little something from the heart...',
    envelopeAction: 'Tap to open',
    artOverlay: 'assets/letter.webp',
    greeting: 'My Dearest,',
    paragraphs: [
      'From the day we took those seven steps together, life has given us so many beautiful chapters.',
      'We welcomed new dreams, celebrated little victories, faced difficult days and created countless memories.',
      'Through every joy and every challenge, we had something precious — each other.',
      'Looking back, every milestone has one thing in common: we experienced it together.',
      'And if I could choose again, I would still choose you.',
      'Happy Anniversary.'
    ],
    signOff: 'Forever yours,',
    anniversaryGreeting: 'Happy Wedding Anniversary'
  },

  // --- Sharing ---
  share: {
    message: 'Celebrating the beautiful wedding journey of Meera & Arjun. Tap to experience their interactive anniversary story:'
  }
};
