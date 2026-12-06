/**
 * App Flow Controller: Original 8-Screen Scrapbook Birthday Experience
 */
(() => {
  const cfg = window.APP_CONFIG;
  const copy = cfg.presets[cfg.preset] || cfg.presets.romantic;

  const screens = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => document.getElementById(`screen-${n}`));
  let musicStarted = false;

  function applyTheme(themeName) {
    document.body.setAttribute("data-theme", themeName || "sky");
  }

  function showScreen(index) {
    screens.forEach((el, idx) => {
      if (idx === index - 1) {
        el.classList.remove("hidden");
        el.classList.add("active");
      } else {
        el.classList.add("hidden");
        el.classList.remove("active");
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startMusicOnce() {
    if (musicStarted) return;
    musicStarted = true;
    window.LuxeAudio.start(cfg.audioUrl, cfg.audioStartSeconds || 0);
    const toggleBtn = document.getElementById("audio-toggle");
    toggleBtn.classList.remove("hidden");
    toggleBtn.classList.add("flex", "playing");
  }

  function hydrateContent() {
    const photos = cfg.photos;
    const getPhoto = (i) => photos[i % photos.length];

    // Theme & optional direct screen preview (?theme=butter&screen=4)
    const params = new URLSearchParams(window.location.search);
    applyTheme(params.get("theme") || cfg.theme);
    const initialScreen = parseInt(params.get("screen"), 10);
    if (initialScreen >= 1 && initialScreen <= 8) {
      showScreen(initialScreen);
    }

    if (cfg.showDemoThemeSwitcher) {
      const switcher = document.getElementById("theme-switcher");
      switcher.classList.remove("hidden");
      switcher.classList.add("flex");
      switcher.querySelectorAll("[data-theme-btn]").forEach((btn) => {
        btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-theme-btn")));
      });
    }

    // Screen 1 & 2
    document.getElementById("s1-stamp-date").textContent = cfg.specialDate || "BDAY";
    document.getElementById("s1-title").textContent = copy.screen1Title;
    document.getElementById("s1-btn-text").textContent = copy.screen1Btn;
    document.getElementById("s2-title").textContent = copy.screen2Title;
    document.getElementById("s2-btn").textContent = copy.screen2Btn;

    // Screen 3: OS Window + Interactive 3-Photo Strip
    const heroPhoto = document.getElementById("s3-hero-photo");
    const stripSources = [getPhoto(0), getPhoto(1), getPhoto(2)];
    heroPhoto.src = stripSources[0];
    document.getElementById("s3-strip-1").src = stripSources[0];
    document.getElementById("s3-strip-2").src = stripSources[1];
    document.getElementById("s3-strip-3").src = stripSources[2];
    document.getElementById("s3-headline").textContent = copy.screen3Headline;

    const s3Thumbs = document.querySelectorAll(".s3-thumb");
    s3Thumbs.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        window.LuxeEffects.vibrate(12);
        heroPhoto.style.opacity = "0.4";
        setTimeout(() => {
          heroPhoto.src = stripSources[idx];
          heroPhoto.style.opacity = "1";
        }, 110);
        s3Thumbs.forEach((b) => b.classList.remove("ring-amber-300", "scale-105"));
        btn.classList.add("ring-amber-300", "scale-105");
      });
    });

    // Screen 4: Photobooth Strip + Letter
    document.getElementById("s4-strip-1").src = getPhoto(1);
    document.getElementById("s4-strip-2").src = getPhoto(2);
    document.getElementById("s4-strip-3").src = getPhoto(3);
    document.getElementById("s4-letter-heading").textContent = copy.letterHeading;
    document.getElementById("s4-letter-body").innerHTML = copy.letterLines
      .map((line) => `<p>${line}</p>`)
      .join("");

    // Screen 5: Gingham Polaroid + Quote
    document.getElementById("s5-photo").src = getPhoto(4);
    document.getElementById("s5-quotes").innerHTML = copy.quoteParagraphs
      .map((q) => `<p>${q}</p>`)
      .join("");
    document.getElementById("s5-next-btn").textContent = `${copy.quoteBtn} →`;

    // Screen 6: 6-Photo Collage Grid + Lightbox Zoom
    document.getElementById("s6-title").textContent = copy.collageTitle;
    const grid = document.getElementById("s6-grid");
    grid.innerHTML = Array.from({ length: 6 }, (_, i) => `
      <button type="button" data-zoom-src="${getPhoto(i)}" class="group aspect-square overflow-hidden rounded-lg border-2 theme-border-ink bg-white hover:scale-[1.03] active:scale-95 transition">
        <img src="${getPhoto(i)}" alt="Moment ${i + 1}" class="w-full h-full object-cover" />
      </button>
    `).join("");

    const modal = document.getElementById("lightbox-modal");
    const modalImg = document.getElementById("lightbox-img");
    grid.querySelectorAll("[data-zoom-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalImg.src = btn.getAttribute("data-zoom-src");
        modal.classList.remove("hidden");
        modal.classList.add("flex");
      });
    });
    document.getElementById("lightbox-close").addEventListener("click", () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
    });

    // Screen 7: Doodle Cake
    document.getElementById("s7-title").textContent = copy.cakeTitle;
    document.getElementById("s7-hint").textContent = copy.cakeHint;

    // Screen 8: Boarding Pass Finale
    document.getElementById("s8-date").textContent = cfg.specialDate || "BDAY";
    document.getElementById("s8-passenger").textContent = cfg.recipientName;
    document.getElementById("s8-stub-passenger").textContent = cfg.recipientName;
    document.getElementById("s8-sender").textContent = cfg.senderName;
    document.getElementById("s8-dest").textContent = copy.passDestination;
    document.getElementById("s8-title").textContent = copy.finaleTitle;

    // Screen 5: Interactive Heart Burst Button
    const heartBtn = document.getElementById("s5-heart-btn");
    heartBtn.addEventListener("click", () => {
      const rect = heartBtn.getBoundingClientRect();
      window.LuxeEffects.vibrate(15);
      window.LuxeEffects.burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
  }

  function initDoodleCake() {
    const candles = Array.from(document.querySelectorAll(".doodle-candle"));
    const statusEl = document.getElementById("s7-status");
    const nextBtn = document.getElementById("s7-next-btn");
    let blownCount = 0;

    candles.forEach((candle) => {
      candle.addEventListener("click", () => {
        if (candle.classList.contains("blown")) return;
        candle.classList.add("blown");
        blownCount++;
        window.LuxeEffects.vibrate(18);

        if (blownCount === candles.length) {
          statusEl.textContent = "YAY! Semua lilin padam! Happy Birthday!! 🎉";
          window.LuxeAudio.playFanfare();
          window.LuxeEffects.launchCelebrationShow();
          nextBtn.classList.remove("hidden");
        } else {
          statusEl.textContent = `${candles.length - blownCount} lilin lagi...`;
        }
      });
    });
  }

  function bindEvents() {
    document.getElementById("s1-btn").addEventListener("click", () => {
      window.LuxeEffects.vibrate(15);
      startMusicOnce();
      showScreen(2);
    });

    document.getElementById("s2-btn").addEventListener("click", () => {
      window.LuxeEffects.vibrate(20);
      window.LuxeEffects.burstConfetti();
      window.LuxeAudio.playFanfare();
      showScreen(3);
    });

    document.getElementById("s3-next-btn").addEventListener("click", () => {
      window.LuxeEffects.vibrate(12);
      showScreen(4);
    });

    document.getElementById("s4-next-btn").addEventListener("click", () => {
      window.LuxeEffects.vibrate(12);
      showScreen(5);
    });

    document.getElementById("s5-next-btn").addEventListener("click", () => {
      window.LuxeEffects.vibrate(12);
      showScreen(6);
    });

    document.getElementById("s6-next-btn").addEventListener("click", () => {
      window.LuxeEffects.vibrate(12);
      showScreen(7);
    });

    document.getElementById("s7-next-btn").addEventListener("click", () => {
      window.LuxeEffects.vibrate([25, 40, 25]);
      window.LuxeAudio.playFanfare();
      window.LuxeEffects.launchCelebrationShow();
      showScreen(8);
    });

    document.getElementById("s8-replay-btn").addEventListener("click", () => {
      window.location.reload();
    });

    const toggleBtn = document.getElementById("audio-toggle");
    const audioLabel = document.getElementById("audio-label");
    toggleBtn.addEventListener("click", () => {
      const active = window.LuxeAudio.toggle();
      toggleBtn.classList.toggle("playing", active);
      audioLabel.textContent = active ? "MUSIC" : "MUTED";
    });
  }

  hydrateContent();
  initDoodleCake();
  bindEvents();
})();
