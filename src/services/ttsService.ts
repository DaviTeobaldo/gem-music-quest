const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
let last: { text: string; options: SpeakOptions } | null = null;

export interface SpeakOptions {
  voiceURI: string | null;
  rate: number;
  onEnd?: () => void;
}

const portugueseVoices = () =>
  supported ? speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('pt')) : [];

export const tts = {
  supported,
  voices: portugueseVoices,

  /** As vozes carregam de forma assíncrona em alguns navegadores. */
  subscribe(callback: () => void): () => void {
    if (!supported) return () => {};
    speechSynthesis.addEventListener('voiceschanged', callback);
    return () => speechSynthesis.removeEventListener('voiceschanged', callback);
  },

  speak(text: string, options: SpeakOptions) {
    if (!supported) return;
    speechSynthesis.cancel();
    last = { text, options };
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = options.rate;
    const voice = portugueseVoices().find((v) => v.voiceURI === options.voiceURI);
    if (voice) utterance.voice = voice;
    utterance.onend = () => options.onEnd?.();
    speechSynthesis.speak(utterance);
  },

  repeat() {
    if (last) this.speak(last.text, last.options);
  },

  stop() {
    if (supported) speechSynthesis.cancel();
  },
};
