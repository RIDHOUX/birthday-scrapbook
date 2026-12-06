/**
 * KONFIGURASI TEMPLATE WEBSITE BIRTHDAY (ORIGINAL SCRAPBOOK EDITION)
 * Edit file ini saja untuk setiap order klien.
 */
window.APP_CONFIG = {
  // Pilih tema warna: "sky" (Biru Gingham), "butter" (Kuning Pastel), atau "berry" (Pink Berry)
  theme: "sky",

  // Pilih preset teks: "romantic" (pasangan) atau "family" (keluarga/sahabat)
  preset: "romantic",

  // Tampilkan tombol ganti tema di pojok kiri atas untuk demo ke calon pembeli
  showDemoThemeSwitcher: true,

  recipientName: "Aurel",
  senderName: "Raka",
  specialDate: "17 AUG",

  // Lagu lokal & titik mulai (detik). Menit 1 pas = 60 detik.
  audioUrl: "assets/audio/dia & INDAHKUS - MALU MALU (Official Music Video).m4a",
  audioStartSeconds: 60,

  // 6 Foto Kenangan (ganti dengan foto klien di assets/photos/)
  photos: [
    "https://picsum.photos/seed/bdaylove1/600/750",
    "https://picsum.photos/seed/bdaylove2/600/750",
    "https://picsum.photos/seed/bdaylove3/600/750",
    "https://picsum.photos/seed/bdaylove4/600/750",
    "https://picsum.photos/seed/bdaylove5/600/750",
    "https://picsum.photos/seed/bdaylove6/600/750",
  ],

  presets: {
    romantic: {
      screen1Title: "HEY YOU'VE GOT A MESSAGE!",
      screen1Btn: "OPEN POSTCARD",
      screen2Title: "ARE YOU READY FOR A SURPRISE?",
      screen2Btn: "YES, SHOW ME!",
      screen3Headline: "HAPPY BIRTHDAY MY LOVE!",
      letterHeading: "FOR YOU",
      letterLines: [
        "TO MY RIDE-OR-DIE! LOVE YOU SO MUCH!",
        "CONGRATS ON ANOTHER YEAR OF BEING AMAZING. MAY YOUR DAY BE FULL OF GOOD VIBES, GOOD CAKE, AND ZERO NONSENSE.",
        "HOPE YOUR SPECIAL DAY BRINGS EVERYTHING THAT YOUR HEART DESIRES. ENJOY YOUR DAY!",
      ],
      quoteParagraphs: [
        "You make my world brighter and my heart fuller.",
        "I hope you see yourself through my eyes: strong, beautiful, resilient, and irreplaceable.",
      ],
      quoteBtn: "OUR FAVE MOMENTS",
      collageTitle: "OUR FAVORITE MOMENTS",
      cakeTitle: "MAKE A WISH & BLOW THE CANDLES!",
      cakeHint: "Ketuk semua lilinnya buat nyalain confetti!",
      passDestination: "THE BEST YEAR YET",
      finaleTitle: "YEY! HAPPY BIRTHDAY LOVE!",
    },
    family: {
      screen1Title: "HEY YOU'VE GOT A MESSAGE!",
      screen1Btn: "OPEN POSTCARD",
      screen2Title: "ARE YOU READY FOR A SURPRISE?",
      screen2Btn: "YES, SHOW ME!",
      screen3Headline: "HAPPY BIRTHDAY TO YOU!",
      letterHeading: "FOR YOU",
      letterLines: [
        "HAPPY BIRTHDAY! SO GRATEFUL TO HAVE YOU IN OUR LIVES!",
        "MAY THIS NEW CHAPTER BRING ENDLESS HEALTH, LAUGHTER, GOOD CAKE, AND WARM MEMORIES.",
        "HOPE YOUR SPECIAL DAY BRINGS EVERYTHING YOUR HEART DESIRES. ENJOY YOUR DAY!",
      ],
      quoteParagraphs: [
        "You make every gathering warmer and every day brighter.",
        "Thank you for always being strong, kind, and truly irreplaceable.",
      ],
      quoteBtn: "OUR FAVE MOMENTS",
      collageTitle: "OUR FAVORITE MOMENTS",
      cakeTitle: "MAKE A WISH & BLOW THE CANDLES!",
      cakeHint: "Ketuk semua lilinnya buat nyalain confetti!",
      passDestination: "ENDLESS HAPPINESS",
      finaleTitle: "YEY! HAPPY BIRTHDAY!",
    },
  },
};
