export const ALARM_PRESETS = [
  {
    id: 'default',
    name: 'Default Alarm',
    description: 'Balanced dual-tone healthcare reminder chime',
  },
  {
    id: 'classic',
    name: 'Classic Alarm Clock',
    description: 'Crisp alternating twin-bell ring pattern',
  },
  {
    id: 'digital',
    name: 'Digital Beep',
    description: 'Clear 3-pulse medical monitor beep',
  },
  {
    id: 'gentle',
    name: 'Gentle Bell',
    description: 'Warm harmonic bell with soft decay',
  },
  {
    id: 'chime',
    name: 'Soft Chime',
    description: 'Soothing ascending pentatonic chime',
  },
  {
    id: 'melody',
    name: 'Morning Melody',
    description: 'Uplifting 4-note wellness melody',
  },
];

let sharedAudioCtx = null;
let previewTimer = null;
let previewAudioEl = null;
let ringInterval = null;
let ringAudioEl = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export async function unlockAudio() {
  const ctx = getAudioContext();
  if (!ctx) return false;
  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    // Play a silent 10ms buffer to unlock iOS/Chrome autoplay
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.02);
    return true;
  } catch {
    return false;
  }
}

function playTone(ctx, freq, startTime, duration, type = 'sine', peakGain = 0.25) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.002, peakGain), startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function playPresetPattern(soundId, volumePercent = 80) {
  const ctx = getAudioContext();
  if (!ctx) return 1500;
  const vol = Math.max(0, Math.min(1, volumePercent / 100)) * 0.45;
  const now = ctx.currentTime;

  switch (soundId) {
    case 'classic': {
      for (let i = 0; i < 6; i++) {
        playTone(ctx, i % 2 === 0 ? 880 : 1046.5, now + i * 0.14, 0.12, 'triangle', vol);
      }
      return 1200;
    }
    case 'digital': {
      playTone(ctx, 1200, now, 0.12, 'square', vol * 0.55);
      playTone(ctx, 1200, now + 0.2, 0.12, 'square', vol * 0.55);
      playTone(ctx, 1200, now + 0.4, 0.18, 'square', vol * 0.55);
      return 1100;
    }
    case 'gentle': {
      playTone(ctx, 523.25, now, 0.7, 'sine', vol);
      playTone(ctx, 1046.5, now, 0.5, 'sine', vol * 0.35);
      playTone(ctx, 659.25, now + 0.55, 0.7, 'sine', vol * 0.9);
      return 1600;
    }
    case 'chime': {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(ctx, n, now + idx * 0.18, 0.45, 'sine', vol * 0.85);
      });
      return 1500;
    }
    case 'melody': {
      const melody = [587.33, 659.25, 783.99, 880, 1046.5];
      melody.forEach((n, idx) => {
        playTone(ctx, n, now + idx * 0.2, 0.35, 'triangle', vol * 0.85);
      });
      return 1600;
    }
    case 'default':
    default: {
      playTone(ctx, 783.99, now, 0.28, 'sine', vol);
      playTone(ctx, 987.77, now + 0.22, 0.38, 'sine', vol);
      return 1200;
    }
  }
}

export function stopPreview() {
  if (previewTimer) {
    clearTimeout(previewTimer);
    previewTimer = null;
  }
  if (previewAudioEl) {
    previewAudioEl.pause();
    previewAudioEl.currentTime = 0;
    previewAudioEl = null;
  }
}

export function playPreview(soundId, volumePercent = 80, customDataUrl = null, onEnded) {
  stopPreview();

  if (soundId === 'custom' && customDataUrl) {
    try {
      previewAudioEl = new Audio(customDataUrl);
      previewAudioEl.volume = Math.max(0, Math.min(1, volumePercent / 100));
      previewAudioEl.onended = () => {
        previewAudioEl = null;
        if (onEnded) onEnded();
      };
      previewAudioEl.play().catch(() => {
        playPresetPattern('default', volumePercent);
        if (onEnded) onEnded();
      });
      previewTimer = setTimeout(() => {
        stopPreview();
        if (onEnded) onEnded();
      }, 6000);
      return;
    } catch {
      // Fallback to synthesized default
    }
  }

  const durationMs = playPresetPattern(soundId, volumePercent);
  previewTimer = setTimeout(() => {
    previewTimer = null;
    if (onEnded) onEnded();
  }, durationMs);
}

export function stopRingingLoop() {
  if (ringInterval) {
    clearInterval(ringInterval);
    ringInterval = null;
  }
  if (ringAudioEl) {
    ringAudioEl.pause();
    ringAudioEl.currentTime = 0;
    ringAudioEl = null;
  }
}

export function startRingingLoop(soundId, volumePercent = 80, customDataUrl = null) {
  stopRingingLoop();
  stopPreview();

  if (soundId === 'custom' && customDataUrl) {
    try {
      ringAudioEl = new Audio(customDataUrl);
      ringAudioEl.loop = true;
      ringAudioEl.volume = Math.max(0, Math.min(1, volumePercent / 100));
      ringAudioEl.play().catch(() => {
        // Fallback to synthesized tone if custom audio blocked
        const stepMs = playPresetPattern('default', volumePercent);
        ringInterval = setInterval(() => {
          playPresetPattern('default', volumePercent);
        }, stepMs + 350);
      });
      return;
    } catch {
      // Fallback below
    }
  }

  const stepMs = playPresetPattern(soundId, volumePercent);
  ringInterval = setInterval(() => {
    playPresetPattern(soundId, volumePercent);
  }, stepMs + 350);
}
