/**
 * LuxeAudio: Memutar file audioUrl mulai dari startSeconds (default 0, misal 60 = menit 1:00),
 * dengan fallback otomatis ke melodi Web Audio API jika file gagal dimuat.
 */
window.LuxeAudio = (() => {
  let ctx = null;
  let playing = false;
  let muted = false;
  let timerId = null;
  let noteIndex = 0;
  let htmlAudio = null;
  let synthStarted = false;

  const NOTES = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
    G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25,
    D5: 587.33, E5: 659.25, G5: 783.99,
  };

  const CELEBRATION_MELODY = [
    ["G4", 220, "C4"], ["G4", 170, null], ["A4", 360, "F4"], ["G4", 360, null], ["C5", 360, "E4"], ["B4", 620, "G4"],
    ["G4", 220, "G4"], ["G4", 170, null], ["A4", 360, "D4"], ["G4", 360, null], ["D5", 360, "G4"], ["C5", 620, "C4"],
    ["G4", 220, "C4"], ["G4", 170, null], ["G5", 360, "E4"], ["E5", 360, null], ["C5", 360, "F4"], ["B4", 360, null], ["A4", 560, "D4"],
    ["F4", 220, "F4"], ["F4", 170, null], ["E5", 360, "C4"], ["C5", 360, null], ["D5", 360, "G4"], ["C5", 750, "C4"],
  ];

  function playSynthNote(freq, durationMs, volume = 0.22, type = "triangle") {
    if (!ctx || muted || !freq) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.32, durationMs / 1000));

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + Math.max(0.35, durationMs / 1000) + 0.05);
  }

  function scheduleNextNote() {
    if (!playing) return;
    const [melodyNote, dur, bassNote] = CELEBRATION_MELODY[noteIndex];
    playSynthNote(NOTES[melodyNote], dur, 0.22, "triangle");
    if (bassNote) {
      playSynthNote(NOTES[bassNote] / 2, dur * 1.4, 0.14, "sine");
    }
    noteIndex = (noteIndex + 1) % CELEBRATION_MELODY.length;
    timerId = setTimeout(scheduleNextNote, dur);
  }

  function startSynthFallback() {
    if (synthStarted) return;
    synthStarted = true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!ctx && AudioCtx) ctx = new AudioCtx();
    if (ctx && ctx.state === "suspended") ctx.resume();
    noteIndex = 0;
    scheduleNextNote();
  }

  function start(audioUrl, startSeconds = 0) {
    if (playing) return;
    playing = true;
    muted = false;

    if (audioUrl && audioUrl.trim() !== "") {
      htmlAudio = new Audio(encodeURI(audioUrl));
      htmlAudio.preload = "auto";
      htmlAudio.volume = 0.75;

      const seekToStart = () => {
        if (startSeconds > 0 && htmlAudio) {
          try {
            htmlAudio.currentTime = startSeconds;
          } catch (_) {}
        }
      };

      htmlAudio.addEventListener("loadedmetadata", seekToStart, { once: true });
      htmlAudio.addEventListener("ended", () => {
        seekToStart();
        htmlAudio.play().catch(() => {});
      });

      htmlAudio.addEventListener("error", () => {
        htmlAudio = null;
        startSynthFallback();
      }, { once: true });

      seekToStart();
      htmlAudio.play().catch(() => {
        htmlAudio = null;
        startSynthFallback();
      });
      return;
    }

    startSynthFallback();
  }

  function playFanfare() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!ctx && AudioCtx) ctx = new AudioCtx();
    if (!ctx || muted) return;
    if (ctx.state === "suspended") ctx.resume();

    const chord = [NOTES.C5, NOTES.E5, NOTES.G5];
    chord.forEach((f, idx) => {
      setTimeout(() => playSynthNote(f, 500, 0.14, "sine"), idx * 75);
    });
  }

  function toggle() {
    muted = !muted;
    if (htmlAudio) htmlAudio.muted = muted;
    if (!muted && ctx && ctx.state === "suspended") ctx.resume();
    return !muted;
  }

  return { start, playFanfare, toggle };
})();
