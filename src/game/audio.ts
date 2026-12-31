import {getSlitherPitch} from './snakeGenerator';

export type HapticPreset =
  | 'clear'
  | 'blocked'
  | 'heartLoss'
  | 'comboMilestone'
  | 'victory'
  | 'gameOver'
  | 'achievement'
  | 'button';

export interface HapticAdapter {
  trigger: (pattern: number | number[]) => boolean;
  triggerPreset?: (preset: HapticPreset) => boolean;
  cancel: () => void;
}

const HAPTIC_PATTERNS: Record<HapticPreset, number | number[]> = {
  clear: 10,
  blocked: [18, 22, 18],
  heartLoss: 34,
  comboMilestone: [14, 16, 14],
  victory: [16, 24, 18, 24, 28],
  gameOver: [32, 24, 32],
  achievement: [12, 20, 18],
  button: 8,
};

const HAPTIC_COOLDOWN_MS: Record<HapticPreset, number> = {
  clear: 55,
  blocked: 80,
  heartLoss: 120,
  comboMilestone: 140,
  victory: 200,
  gameOver: 200,
  achievement: 220,
  button: 45,
};

const defaultWebHapticAdapter: HapticAdapter = {
  trigger(pattern: number | number[]) {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        return Boolean(navigator.vibrate(pattern));
      } catch {
        return false;
      }
    }
    return false;
  },
  cancel() {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(0);
      } catch {
        // Ignore vibrate cancel failures in restricted contexts
      }
    }
  },
};

let activeHapticAdapter: HapticAdapter = defaultWebHapticAdapter;
let lastHapticAtMs = 0;

export function setHapticAdapter(adapter: HapticAdapter | null): void {
  activeHapticAdapter = adapter ?? defaultWebHapticAdapter;
}

export function resetHapticThrottleForTests(): void {
  lastHapticAtMs = 0;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private slitherNoiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private gestureUnlocked = false;
  private hidden = false;
  private activeVoices = 0;
  private readonly maxConcurrentVoices = 12;
  private voiceTimers = new Set<number>();
  private lastClearSoundMs = 0;
  private lastButtonSoundMs = 0;

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.85,
        this.ctx.currentTime,
        0.015,
      );
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setAppHidden(hidden: boolean): void {
    this.hidden = hidden;
    if (!this.ctx) return;
    if (hidden) {
      if (this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    } else if (
      this.gestureUnlocked &&
      !this.muted &&
      (this.ctx.state === 'suspended' ||
        (this.ctx.state as string) === 'interrupted')
    ) {
      this.ctx.resume().catch(() => {});
    }
  }

  /**
   * Call strictly from direct user pointer/key gesture handlers so browsers
   * never emit autoplay AudioContext warnings on automatic page loads.
   */
  public unlockFromGesture(): void {
    this.gestureUnlocked = true;
    this.ensureContext();
    if (
      this.ctx &&
      !this.hidden &&
      (this.ctx.state === 'suspended' ||
        (this.ctx.state as string) === 'interrupted')
    ) {
      this.ctx.resume().catch(() => {});
    }
  }

  /** Backward-compatible alias that safely requires prior user gesture or current gesture context. */
  public unlock(): void {
    this.unlockFromGesture();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || !this.gestureUnlocked) return null;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext?: typeof AudioContext})
          .webkitAudioContext;
      if (!AudioCtor) return null;
      const ctx = new AudioCtor();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.knee.setValueAtTime(14, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);
      compressor.attack.setValueAtTime(0.004, ctx.currentTime);
      compressor.release.setValueAtTime(0.14, ctx.currentTime);

      const master = ctx.createGain();
      master.gain.setValueAtTime(this.muted ? 0 : 0.85, ctx.currentTime);

      compressor.connect(master);
      master.connect(ctx.destination);

      ctx.onstatechange = () => {
        if (
          !this.hidden &&
          this.gestureUnlocked &&
          !this.muted &&
          (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted')
        ) {
          ctx.resume().catch(() => {});
        }
      };

      this.ctx = ctx;
      this.compressor = compressor;
      this.masterGain = master;
      this.slitherNoiseBuffer = null;
    }
    return this.ctx;
  }

  private getSlitherNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (
      this.slitherNoiseBuffer &&
      this.slitherNoiseBuffer.sampleRate === ctx.sampleRate
    ) {
      return this.slitherNoiseBuffer;
    }
    const dur = 0.145;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / sampleCount) * Math.PI);
    }
    this.slitherNoiseBuffer = buffer;
    return buffer;
  }

  private getReadyOutput(): {ctx: AudioContext; out: AudioNode} | null {
    if (this.muted || this.hidden || !this.gestureUnlocked) return null;
    const ctx = this.ensureContext();
    if (!ctx || !this.compressor) return null;
    if (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted') {
      ctx.resume().catch(() => {});
    }
    if (this.activeVoices >= this.maxConcurrentVoices) return null;
    return {ctx, out: this.compressor};
  }

  private trackVoice(durationSec: number): boolean {
    if (this.activeVoices >= this.maxConcurrentVoices) return false;
    this.activeVoices += 1;
    if (typeof window !== 'undefined') {
      const id = window.setTimeout(
        () => {
          this.voiceTimers.delete(id);
          this.activeVoices = Math.max(0, this.activeVoices - 1);
        },
        Math.max(40, Math.ceil(durationSec * 1000) + 25),
      );
      this.voiceTimers.add(id);
    } else {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    }
    return true;
  }

  public disposeTimers(): void {
    if (typeof window !== 'undefined') {
      this.voiceTimers.forEach((id) => window.clearTimeout(id));
    }
    this.voiceTimers.clear();
    this.activeVoices = 0;
  }

  private autoDisconnect(source: AudioScheduledSourceNode, nodes: AudioNode[]): void {
    source.onended = () => {
      for (let i = 0; i < nodes.length; i++) {
        try {
          nodes[i].disconnect();
        } catch {
          // Ignore already disconnected nodes
        }
      }
    };
  }

  public playButtonPress(): void {
    const nowPerf = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (nowPerf - this.lastButtonSoundMs < 40) return;
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.06)) return;
    this.lastButtonSoundMs = nowPerf;

    const {ctx, out} = ready;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(out);
    this.autoDisconnect(osc, [osc, gain]);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playClearSlither(combo: number): void {
    const nowPerf = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (nowPerf - this.lastClearSoundMs < 35) return;
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.18)) return;
    this.lastClearSoundMs = nowPerf;

    const {ctx, out} = ready;
    const now = ctx.currentTime;
    const baseFreq = getSlitherPitch(combo);
    const dur = 0.145;

    const noise = ctx.createBufferSource();
    noise.buffer = this.getSlitherNoiseBuffer(ctx);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(2.5, now);
    bp.frequency.setValueAtTime(baseFreq * 1.05, now);
    bp.frequency.exponentialRampToValueAtTime(baseFreq * 2.6, now + dur);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.075, now + 0.02);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(out);
    this.autoDisconnect(noise, [noise, bp, nGain]);
    noise.start(now);

    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq * 0.9, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.08, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.14);

    oGain.gain.setValueAtTime(0.0001, now);
    oGain.gain.linearRampToValueAtTime(0.14, now + 0.012);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

    osc.connect(oGain);
    oGain.connect(out);
    this.autoDisconnect(osc, [osc, oGain]);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playBlockedThud(): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.16)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.11);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(290, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    this.autoDisconnect(osc, [osc, filter, gain]);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playHeartLoss(): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.22)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(148, now + 0.18);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);

    osc.connect(gain);
    gain.connect(out);
    this.autoDisconnect(osc, [osc, gain]);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  public playHintPing(): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.28)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(659.25, now);
    osc.frequency.exponentialRampToValueAtTime(987.77, now + 0.15);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(gain);
    gain.connect(out);
    this.autoDisconnect(osc, [osc, gain]);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  public playComboMilestone(threshold: number): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.32)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const base =
      threshold >= 20
        ? 880
        : threshold >= 12
          ? 783.99
          : threshold >= 8
            ? 698.46
            : threshold >= 5
              ? 659.25
              : 587.33;
    const chord = [base, base * 1.25, base * 1.5];

    chord.forEach((freq, idx) => {
      const start = now + idx * 0.036;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.085, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);

      osc.connect(gain);
      gain.connect(out);
      this.autoDisconnect(osc, [osc, gain]);
      osc.start(start);
      osc.stop(start + 0.26);
    });
  }

  public playLevelComplete(): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.75)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.064;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.115, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);

      osc.connect(gain);
      gain.connect(out);
      this.autoDisconnect(osc, [osc, gain]);
      osc.start(start);
      osc.stop(start + 0.44);
    });
  }

  public playSectionUnlock(): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.9)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.068;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.016);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);

      osc.connect(gain);
      gain.connect(out);
      this.autoDisconnect(osc, [osc, gain]);
      osc.start(start);
      osc.stop(start + 0.52);
    });
  }

  public playCampaignComplete(): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(1.1)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.125, start + 0.016);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.58);

      osc.connect(gain);
      gain.connect(out);
      this.autoDisconnect(osc, [osc, gain]);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  }

  public playAchievementUnlock(): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.55)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const notes = [659.25, 880.0, 1174.66];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.052;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.095, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);

      osc.connect(gain);
      gain.connect(out);
      this.autoDisconnect(osc, [osc, gain]);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  }

  public playGameOver(): void {
    const ready = this.getReadyOutput();
    if (!ready || !this.trackVoice(0.55)) return;
    const {ctx, out} = ready;

    const now = ctx.currentTime;
    const notes = [392.0, 329.63, 261.63];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.095;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.13, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);

      osc.connect(gain);
      gain.connect(out);
      this.autoDisconnect(osc, [osc, gain]);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  }
}

export const soundEngine = new SoundEngine();

function isAppHiddenForHaptics(): boolean {
  return typeof document !== 'undefined' && Boolean(document.hidden);
}

export function triggerHapticPreset(
  preset: HapticPreset,
  enabled = true,
  nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now(),
): boolean {
  if (!enabled || isAppHiddenForHaptics()) return false;
  const cooldown = HAPTIC_COOLDOWN_MS[preset];
  if (nowMs - lastHapticAtMs < cooldown) return false;
  lastHapticAtMs = nowMs;
  if (typeof activeHapticAdapter.triggerPreset === 'function') {
    return activeHapticAdapter.triggerPreset(preset);
  }
  return triggerHaptic(HAPTIC_PATTERNS[preset], enabled);
}

export function triggerHaptic(
  pattern: number | number[],
  enabled = true,
): boolean {
  if (!enabled || isAppHiddenForHaptics()) return false;
  return activeHapticAdapter.trigger(pattern);
}

export function cancelHaptics(): void {
  activeHapticAdapter.cancel();
}
