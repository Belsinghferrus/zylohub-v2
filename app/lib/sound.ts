let ctx: AudioContext | null = null;

export function clack() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();

    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();

    o.type = "square";
    o.frequency.setValueAtTime(140 + Math.random() * 60, t);
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);

    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.04);
  } catch {
    /* audio unavailable — ignore */
  }
}

export function ding() {
    try {
      if (!ctx) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctx = new AC();
      }
      if (ctx.state === "suspended") ctx.resume();
  
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
  
      o.type = "triangle";
      o.frequency.setValueAtTime(1200, t);
      o.frequency.exponentialRampToValueAtTime(1600, t + 0.06);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.08, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
  
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.36);
    } catch {
      /* ignore */
    }
  }