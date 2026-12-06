/**
 * LuxeEffects: Confetti, Touch Sparkles, dan Floating Love Hearts Burst
 * untuk tema Scrapbook.
 */
window.LuxeEffects = (() => {
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");
  const particles = [];
  let rafId = null;

  function resize() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function vibrate(ms = 18) {
    if (navigator.vibrate) navigator.vibrate(ms);
  }

  function spawn(x, y, opts = {}) {
    particles.push({
      x,
      y,
      vx: opts.vx ?? (Math.random() - 0.5) * 2,
      vy: opts.vy ?? (Math.random() - 0.5) * 2 - 0.5,
      size: opts.size ?? Math.random() * 4 + 2,
      color: opts.color ?? "#1D4E89",
      alpha: opts.alpha ?? 0.95,
      decay: opts.decay ?? 0.018,
      gravity: opts.gravity ?? 0.12,
      shape: opts.shape ?? "rect", // "rect" | "circle" | "heart"
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.16,
    });
    if (!rafId) loop();
  }

  function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.4, x, y + size);
    ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.4, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
    ctx.closePath();
    ctx.fill();
  }

  function loop() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.alpha -= p.decay;
      p.rotation += p.spin;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.alpha);
      fxCtx.fillStyle = p.color;
      if (p.shape === "heart") {
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rotation * 0.35);
        drawHeart(fxCtx, 0, -p.size * 0.5, p.size * 1.6);
      } else if (p.shape === "rect") {
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rotation);
        fxCtx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1);
      } else {
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function burstConfetti(originX = window.innerWidth / 2, originY = window.innerHeight * 0.45, count = 80) {
    const palette = ["#1D4E89", "#8BB8E8", "#FDFBF7", "#FFD166", "#F497B6"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 2.5;
      spawn(originX, originY, {
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: Math.random() * 4.5 + 3,
        color: palette[i % palette.length],
        decay: 0.011,
        gravity: 0.15,
        shape: "rect",
      });
    }
  }

  // Interactive Love Hearts Burst (Screen 5 heart button)
  function burstHearts(originX, originY) {
    const palette = ["#E6396B", "#F497B6", "#1D4E89", "#8BB8E8", "#FF758F"];
    for (let i = 0; i < 22; i++) {
      spawn(originX + (Math.random() - 0.5) * 24, originY + (Math.random() - 0.5) * 12, {
        vx: (Math.random() - 0.5) * 4.2,
        vy: -(Math.random() * 4.5 + 2.2),
        size: Math.random() * 7 + 8,
        color: palette[i % palette.length],
        decay: 0.013,
        gravity: 0.04,
        shape: "heart",
      });
    }
  }

  function launchCelebrationShow() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    burstConfetti(w * 0.5, h * 0.45, 90);
    setTimeout(() => burstConfetti(w * 0.25, h * 0.3, 65), 260);
    setTimeout(() => burstConfetti(w * 0.75, h * 0.3, 65), 520);
  }

  window.addEventListener("pointerdown", (e) => {
    const palette = ["#1D4E89", "#8BB8E8", "#FDFBF7"];
    for (let i = 0; i < 6; i++) {
      spawn(e.clientX, e.clientY, {
        vx: (Math.random() - 0.5) * 3.5,
        vy: (Math.random() - 0.5) * 3.5,
        size: 3,
        color: palette[i % palette.length],
        decay: 0.03,
        gravity: 0.05,
        shape: "circle",
      });
    }
  }, { passive: true });

  return { vibrate, burstConfetti, burstHearts, launchCelebrationShow };
})();
