// Web Audio API synthesizer for satisfying system sound feedback
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playTap(enabled: boolean) {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.setValueAtTime(400, ctx.currentTime + 0.05);

    gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {
    console.warn('Audio Context is blocked or unsupported', e);
  }
}

export function playSweep(enabled: boolean) {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    const duration = 0.5;
    
    // Create synthesizer nodes
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gainNode = ctx.createGain();

    // Configuration: sweeping noise-like saw wave filter
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + duration);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + duration);
    filter.Q.setValueAtTime(8, ctx.currentTime);

    // Fade out gain smoothly
    gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.warn('Audio Context is blocked or unsupported', e);
  }
}

export function playSuccessChime(enabled: boolean) {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    const t = ctx.currentTime;

    // Play double bell chime (perfect finish feedback)
    const playChimeNode = (freq: number, startDelay: number) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + startDelay);

      gainNode.gain.setValueAtTime(0, t);
      gainNode.gain.setValueAtTime(0.05, t + startDelay);
      gainNode.gain.exponentialRampToValueAtTime(0.001, t + startDelay + 0.4);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(t + startDelay);
      osc.stop(t + startDelay + 0.4);
    };

    playChimeNode(600, 0);
    playChimeNode(900, 0.08);
  } catch (e) {
    console.warn('Audio Context is blocked or unsupported', e);
  }
}
