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

  // 6 Foto: 5 foto pasangan liburan + foto ke-5 (index 4) foto cewek sendiri untuk Layar 5
  photos: [
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Happy_young_honeymoon_couple_having_fun_on_the_beach._Ocean%2C_tropical_vacation_on_Bali_island%2C_Indonesia._%2847955055743%29.jpg/960px-Happy_young_honeymoon_couple_having_fun_on_the_beach._Ocean%2C_tropical_vacation_on_Bali_island%2C_Indonesia._%2847955055743%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/d/de/Romantic_couple_during_a_bali_sunset_%287590461584%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/c/ca/Couple_on_the_beach_at_sunset-_Fort_Walton_Beach%2C_Florida_%289101316091%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/d/d0/Couples_on_the_beach_at_sunset-_Captiva_Island%2C_Florid_%289103803844%29.jpg",
    "https://images.unsplash.com/photo-1489507423881-4df2d5eb5d06?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1759559584015-4600f0a0ec72?auto=format&fit=crop&w=800&q=80",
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
