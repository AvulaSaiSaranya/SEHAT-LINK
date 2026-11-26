// Web Speech API wrapper for Voice SOS in English and Kannada

export interface SpeechRecognitionResult {
  transcript: string;
  matchedTrigger: boolean;
  intent: 'emergency_sos' | 'call_108' | 'unknown';
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
}

export class SpeechRecognitionService {
  private recognition: any = null;
  private isListening = false;

  constructor(
    private onResult: (res: SpeechRecognitionResult) => void,
    private onError: (error: string) => void,
    private onStateChange: (listening: boolean) => void
  ) {
    if (isSpeechRecognitionSupported()) {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 3;

      this.recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        const detected = this.analyzeTranscript(transcript);
        this.onResult({
          transcript: event.results[0][0].transcript,
          matchedTrigger: detected.matched,
          intent: detected.intent,
        });
      };

      this.recognition.onerror = (event: any) => {
        this.isListening = false;
        this.onStateChange(false);
        this.onError(event.error || 'Speech recognition error');
      };

      this.recognition.onend = () => {
        this.isListening = false;
        this.onStateChange(false);
      };
    }
  }

  public startListening(lang: 'en' | 'kn' = 'en') {
    if (!this.recognition) {
      this.onError('Speech recognition not supported in this browser.');
      return;
    }

    try {
      this.recognition.lang = lang === 'kn' ? 'kn-IN' : 'en-IN';
      this.recognition.start();
      this.isListening = true;
      this.onStateChange(true);
    } catch (e: any) {
      console.warn('Recognition start issue:', e);
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
      this.onStateChange(false);
    }
  }

  private analyzeTranscript(text: string): { matched: boolean; intent: 'emergency_sos' | 'call_108' | 'unknown' } {
    const t = text.toLowerCase();

    // English keywords
    const enTriggers = ['help me', 'emergency', 'call ambulance', 'heart attack', 'save me', 'need help', 'accident', 'hospital'];
    // Kannada keywords
    const knTriggers = ['ಸಹಾಯ', 'ತುರ್ತು', 'ಆಸ್ಪತ್ರೆ', 'ನನಗೆ ಸಹಾಯ ಬೇಕು', 'ಆಂಬ್ಯುಲೆನ್ಸ್', 'ಡಾಕ್ಟರ್', 'ಕಾಪಾಡಿ'];

    const matchedEn = enTriggers.some(kw => t.includes(kw));
    const matchedKn = knTriggers.some(kw => t.includes(kw));

    if (t.includes('108') || t.includes('ambulance') || t.includes('ಆಂಬ್ಯುಲೆನ್ಸ್')) {
      return { matched: true, intent: 'call_108' };
    }

    if (matchedEn || matchedKn) {
      return { matched: true, intent: 'emergency_sos' };
    }

    return { matched: false, intent: 'unknown' };
  }
}
