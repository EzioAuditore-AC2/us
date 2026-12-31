/**
 * Local Web Audio API romantic felt-piano & warm ambient pad synthesizer.
 * Zero external audio URLs or third-party dependencies — works reliably offline
 * and starts gracefully on the user's "Open My Letter" interaction.
 */

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private loopTimer: number | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private isMuted = false;
  private readonly targetVolume = 0.24;

  // Tender romantic chord progression in D Major / B minor (Hz)
  // Dmaj9 -> Bm9 -> Gmaj7 -> A6sus4
  private readonly phrases: Array<{pad: number[]; melody: number[]}> = [
    {
      pad: [146.83, 220.0, 277.18, 329.63], // D3, A3, C#4, E4
      melody: [587.33, 554.37, 440.0, 659.25], // D5, C#5, A4, E5
    },
    {
      pad: [123.47, 185.0, 246.94, 293.66], // B2, F#3, B3, D4
      melody: [554.37, 493.88, 369.99, 440.0], // C#5, B4, F#4, A4
    },
    {
      pad: [196.0, 246.94, 293.66, 369.99], // G3, B3, D4, F#4
      melody: [493.88, 587.33, 554.37, 440.0], // B4, D5, C#5, A4
    },
    {
      pad: [110.0, 164.81, 220.0, 277.18], // A2, E3, A3, C#4
      melody: [440.0, 493.88, 554.37, 329.63], // A4, B4, C#5, E4
    },
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Warm analog low-pass filter so sound feels like felt piano on tape
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(1450, this.ctx.currentTime);
      this.filterNode.Q.setValueAtTime(0.6, this.ctx.currentTime);

      // Soft cinematic stereo-like ambience via gentle delay echo
      this.delayNode = this.ctx.createDelay(1.2);
      this.delayNode.delayTime.setValueAtTime(0.42, this.ctx.currentTime);
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.setValueAtTime(0.32, this.ctx.currentTime);

      const wetGain = this.ctx.createGain();
      wetGain.gain.setValueAtTime(0.28, this.ctx.currentTime);

      this.filterNode.connect(this.masterGain);
      this.filterNode.connect(this.delayNode);
      this.delayNode.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      this.delayNode.connect(wetGain);
      wetGain.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    return this.ctx;
  }

  private playFeltPianoNote(freq: number, startOffset: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime + startOffset;

    const oscMain = this.ctx.createOscillator();
    const oscWarm = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(freq, now);

    oscWarm.type = 'triangle';
    oscWarm.frequency.setValueAtTime(freq * 0.5, now);

    const warmMix = this.ctx.createGain();
    warmMix.gain.setValueAtTime(0.16, now);

    // Gentle felt hammer envelope
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(peakGain, now + 0.09);
    noteGain.gain.exponentialRampToValueAtTime(peakGain * 0.35, now + duration * 0.45);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscMain.connect(noteGain);
    oscWarm.connect(warmMix);
    warmMix.connect(noteGain);
    noteGain.connect(this.filterNode);

    oscMain.start(now);
    oscWarm.start(now);
    oscMain.stop(now + duration + 0.05);
    oscWarm.stop(now + duration + 0.05);
  }

  private playWarmPadChord(freqs: number[], duration: number) {
    if (!this.ctx || !this.filterNode) return;
    const now = this.ctx.currentTime;

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.filterNode) return;
      const osc = this.ctx.createOscillator();
      const padGain = this.ctx.createGain();

      osc.type = 'sine';
      // Slight subtle warmth detune
      osc.frequency.setValueAtTime(freq + (idx % 2 === 0 ? 0.25 : -0.25), now);

      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.045, now + 1.4);
      padGain.gain.linearRampToValueAtTime(0.032, now + duration - 1.2);
      padGain.gain.linearRampToValueAtTime(0.0001, now + duration);

      osc.connect(padGain);
      padGain.connect(this.filterNode);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }

  private scheduleBar() {
    if (!this.isPlaying || !this.ctx) return;

    const phrase = this.phrases[this.stepIndex % this.phrases.length];
    const barDuration = 5.6;

    // Sustained warm harmonic cushion
    this.playWarmPadChord(phrase.pad, barDuration + 0.8);

    // Delicate arpeggiated piano notes with human rubato timing
    const noteOffsets = [0.25, 1.55, 2.95, 4.2];
    phrase.melody.forEach((note, index) => {
      const offset = noteOffsets[index] ?? index * 1.3;
      this.playFeltPianoNote(note, offset, 3.2, index === 0 ? 0.12 : 0.085);
    });

    // Subtle tender bass anchor
    this.playFeltPianoNote(phrase.pad[0] * 0.5, 0.05, 4.8, 0.09);

    this.stepIndex += 1;
    this.loopTimer = window.setTimeout(() => this.scheduleBar(), barDuration * 1000);
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.scheduleBar();
    }

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(
      this.isMuted ? 0.0001 : this.targetVolume,
      now + 1.8,
    );
    return true;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(
      muted ? 0.0001 : this.targetVolume,
      now + 0.45,
    );
  }

  public stop() {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }
  }
}

export const romanticAudio = new RomanticAudioEngine();
