// High-fidelity Alice voice audio engine (ElevenLabs Alice + pre-cached MP3s + Web Audio effects)
import { audioMap } from './audioMap';

const ELEVENLABS_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const API_KEY =
  import.meta.env?.VITE_ELEVENLABS_API_KEY ||
  'sk_1477a0b0a31e89b834b1e17ca4468c02a6e8bf554f621c5a';

class SoundEngine {
  constructor() {
    this.currentAudio = null;
    this.audioEnabled = true;
    this.isPlaying = false;
    this.queue = [];
    this.lastClickTime = 0;
    this.playbackSession = 0;
    this.audioCtx = null;
    this.dynamicCache = new Map();
  }

  getAudioContext() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  setAudioEnabled(enabled) {
    this.audioEnabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  stop() {
    this.playbackSession += 1;
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.onended = null;
      this.currentAudio.onerror = null;
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    this.isPlaying = false;
    this.queue = [];
  }

  playClickSound() {
    if (!this.audioEnabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(820, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.07, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // ignore
    }
  }

  playCorrectChime() {
    if (!this.audioEnabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.11, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.25);
      });
    } catch {
      // ignore
    }
  }

  playDragClick() {
    if (!this.audioEnabled) return;
    try {
      const now = Date.now();
      if (this.lastClickTime && now - this.lastClickTime < 45) return;
      this.lastClickTime = now;
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(900, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 0.018);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.018);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.018);
    } catch {
      // ignore
    }
  }

  async resolveUrl(textOrKey) {
    if (!textOrKey) return null;
    const direct = audioMap[textOrKey] || audioMap[`key:${textOrKey}`];
    if (direct) return direct;
    if (this.dynamicCache.has(textOrKey)) {
      return this.dynamicCache.get(textOrKey);
    }
    if (!API_KEY || textOrKey.startsWith('key:')) return null;

    try {
      const res = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID}`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': API_KEY,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: textOrKey,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: 0.45,
              similarity_boost: 0.75,
            },
          }),
        }
      );
      if (res.ok) {
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        this.dynamicCache.set(textOrKey, blobUrl);
        return blobUrl;
      }
    } catch {
      // silently ignore network errors offline
    }
    return null;
  }

  async playNext() {
    if (!this.audioEnabled || this.queue.length === 0) {
      this.isPlaying = false;
      this.currentAudio = null;
      return;
    }

    const sessionId = this.playbackSession;
    this.isPlaying = true;
    const nextItem = this.queue.shift();
    const url = await this.resolveUrl(nextItem);

    if (sessionId !== this.playbackSession) return;
    if (!url) {
      this.playNext();
      return;
    }

    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.onended = null;
      this.currentAudio.onerror = null;
      this.currentAudio = null;
    }

    try {
      const audio = new Audio(url);
      this.currentAudio = audio;
      audio.onended = () => {
        if (sessionId === this.playbackSession) {
          this.currentAudio = null;
          this.playNext();
        }
      };
      audio.onerror = () => {
        if (sessionId === this.playbackSession) {
          this.currentAudio = null;
          this.playNext();
        }
      };
      audio.play().catch(() => {
        if (sessionId === this.playbackSession) {
          this.isPlaying = false;
        }
      });
    } catch {
      if (sessionId === this.playbackSession) {
        this.playNext();
      }
    }
  }

  playText(textOrKey, restart = true) {
    if (!this.audioEnabled || !textOrKey) return;
    if (restart) {
      this.stop();
    }
    const items = Array.isArray(textOrKey) ? textOrKey : [textOrKey];
    this.queue.push(...items.filter(Boolean));
    if (!this.isPlaying) {
      this.playNext();
    }
  }

  enqueue(textOrKey) {
    if (!this.audioEnabled || !textOrKey) return;
    this.queue.push(textOrKey);
    if (!this.isPlaying) {
      this.playNext();
    }
  }
}

export const soundEngine = new SoundEngine();
export const narrate = (text, restart = true) => soundEngine.playText(text, restart);
export const stopNarration = () => soundEngine.stop();
export const playClickSound = () => soundEngine.playClickSound();
export const playCorrectChime = () => soundEngine.playCorrectChime();
export default soundEngine;
