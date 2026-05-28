/**
 * Speaks text in Spanish using the Web Speech API's SpeechSynthesis.
 * Provides a callback with the state.
 */
export function speakSpanish(text: string, onStart?: () => void, onEnd?: () => void): boolean {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn("Speech Synthesis not supported in this browser.");
    return false;
  }

  // Cancel current speaking
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES'; // Spanish (Spain)

  // Find a Spanish voice if available
  const voices = window.speechSynthesis.getVoices();
  const spanishVoice = voices.find(voice => voice.lang.startsWith('es-') || voice.lang.includes('Spanish'));
  if (spanishVoice) {
    utterance.voice = spanishVoice;
  }
  
  // Slower rate for children to understand clearly
  utterance.rate = 0.75; 
  utterance.pitch = 1.1; // Cute high pitch for kids

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;

  window.speechSynthesis.speak(utterance);
  return true;
}

/**
 * Pre-loads voices (useful for Chrome which loads them asynchronously)
 */
export function initVoices(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.getVoices();
  }
}
