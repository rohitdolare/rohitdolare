/**
 * Ambient soundtrack — "Aura (Long Version)" via chosic.com
 * Web Audio graph with analyser for wave animation.
 */

const STORAGE_KEY = "rd-ambient-v3";
const AUDIO_SRC = "/audio/ambient.mp3";
const TARGET_GAIN = 0.28;
const FADE_MS = 1200;

type AmbientEngine = {
  start: () => Promise<void>;
  stop: () => void;
  setEnabled: (on: boolean) => Promise<void>;
  getWaveform: (out: Uint8Array<ArrayBuffer>) => boolean;
  destroy: () => void;
};

export function createAmbientEngine(): AmbientEngine {
  let audio: HTMLAudioElement | null = null;
  let ctx: AudioContext | null = null;
  let gain: GainNode | null = null;
  let analyser: AnalyserNode | null = null;
  let source: MediaElementAudioSourceNode | null = null;
  let wanted = false;
  let fadeTimer: number | null = null;

  function clearFade() {
    if (fadeTimer !== null) {
      window.clearTimeout(fadeTimer);
      fadeTimer = null;
    }
  }

  async function ensureGraph() {
    if (!audio) {
      const el = new Audio();
      el.preload = "none";
      el.loop = true;
      el.setAttribute("playsinline", "true");
      el.crossOrigin = "anonymous";
      el.src = AUDIO_SRC;
      el.volume = 1;
      audio = el;
    }

    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      ctx = new AC();
    }

    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    if (!gain) {
      gain = ctx.createGain();
      gain.gain.value = 0;
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.82;
      source = ctx.createMediaElementSource(audio);
      source.connect(gain);
      gain.connect(analyser);
      analyser.connect(ctx.destination);
    }

    return { audio, ctx, gain, analyser };
  }

  function fadeGain(to: number, ms: number) {
    if (!ctx || !gain) return;
    clearFade();
    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(to, now + ms / 1000);
  }

  return {
    async start() {
      wanted = true;
      const graph = await ensureGraph();

      try {
        await graph.audio.play();
      } catch {
        wanted = false;
        return;
      }

      if (!wanted) {
        graph.audio.pause();
        return;
      }

      fadeGain(TARGET_GAIN, FADE_MS);
    },

    stop() {
      wanted = false;
      if (!audio || !ctx || !gain) return;
      fadeGain(0, FADE_MS * 0.75);
      clearFade();
      fadeTimer = window.setTimeout(() => {
        audio?.pause();
        fadeTimer = null;
      }, FADE_MS * 0.75 + 40);
    },

    async setEnabled(on: boolean) {
      if (on) await this.start();
      else this.stop();
    },

    getWaveform(out: Uint8Array<ArrayBuffer>) {
      if (!analyser || !wanted || !audio || audio.paused) return false;
      analyser.getByteTimeDomainData(out);
      return true;
    },

    destroy() {
      wanted = false;
      clearFade();
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        audio = null;
      }
      try {
        source?.disconnect();
        gain?.disconnect();
        analyser?.disconnect();
      } catch {
        /* already disconnected */
      }
      source = null;
      gain = null;
      analyser = null;
      if (ctx) {
        void ctx.close();
        ctx = null;
      }
    },
  };
}

/** Default ON when unset. Only explicit "off" mutes. */
export function readAmbientPreference(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "off") return false;
    return true;
  } catch {
    return true;
  }
}

export function writeAmbientPreference(on: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    /* private mode */
  }
}
