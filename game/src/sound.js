// Tiny sounds, made with the Web Audio oscillator — no audio files, no
// network. Every call is guarded, so a browser without audio still plays fine.
export function createSound() {
  let enabled = true;
  let context = null;

  function ctx() {
    try {
      if (!context) context = new (window.AudioContext || window.webkitAudioContext)();
      if (context.state === 'suspended') context.resume();
      return context;
    } catch {
      return null;
    }
  }

  function tone(freq, seconds, delay, type) {
    if (!enabled) return;
    const ac = ctx();
    if (!ac) return;
    try {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, ac.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + delay + seconds);
      osc.connect(gain).connect(ac.destination);
      osc.start(ac.currentTime + delay);
      osc.stop(ac.currentTime + delay + seconds);
    } catch {
      // Sound is garnish; a failure here must never stop the game.
    }
  }

  return {
    pickup() { tone(660, 0.15, 0, 'triangle'); tone(880, 0.2, 0.08, 'triangle'); },
    light() { tone(523, 0.25, 0, 'sine'); tone(659, 0.25, 0.1, 'sine'); tone(784, 0.4, 0.2, 'sine'); },
    happy() { tone(392, 0.2, 0, 'sine'); tone(523, 0.3, 0.12, 'sine'); },
    step() { tone(220, 0.08, 0, 'sine'); },
    win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, i * 0.15, 'sine')); },
    toggle() { enabled = !enabled; return enabled; },
    isEnabled() { return enabled; },
  };
}
