import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Mic,
  MicOff,
  X,
  Volume2,
  AlertTriangle,
  CheckCircle,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import {
  SpeechRecognitionService,
  isSpeechRecognitionSupported,
} from '../../utils/speechRecognition';

export const VoiceSosModal: React.FC = () => {
  const {
    isVoiceSosOpen,
    setIsVoiceSosOpen,
    language,
    setIsSosModalOpen,
    currentUser,
  } = useApp();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [detectedTrigger, setDetectedTrigger] = useState<string | null>(null);
  const [speechService, setSpeechService] = useState<SpeechRecognitionService | null>(null);
  const [browserSupported, setBrowserSupported] = useState(true);

  useEffect(() => {
    setBrowserSupported(isSpeechRecognitionSupported());

    const service = new SpeechRecognitionService(
      res => {
        setTranscript(res.transcript);
        if (res.matchedTrigger) {
          setDetectedTrigger(res.intent);
        }
      },
      err => {
        console.warn('Speech err:', err);
      },
      listening => {
        setIsListening(listening);
      }
    );

    setSpeechService(service);

    return () => {
      service.stopListening();
    };
  }, []);

  if (!isVoiceSosOpen) return null;

  const handleStartMic = () => {
    setTranscript('');
    setDetectedTrigger(null);
    speechService?.startListening(language);
  };

  const handleStopMic = () => {
    speechService?.stopListening();
  };

  // Safe manual simulation buttons for testing environments
  const handleSimulatedTrigger = (phrase: string, intent: string) => {
    setTranscript(phrase);
    setDetectedTrigger(intent);
  };

  const handleConfirmTrigger = () => {
    setIsVoiceSosOpen(false);
    setIsSosModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border-2 border-teal-500 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-700 to-emerald-700 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <Mic className="w-6 h-6 animate-pulse" />
            <div>
              <h3 className="font-extrabold text-base">Voice Emergency SOS</h3>
              <p className="text-[11px] text-teal-100">ಧ್ವನಿ ತುರ್ತು ನೆರವು (Kannada & English)</p>
            </div>
          </div>
          <button
            onClick={() => {
              handleStopMic();
              setIsVoiceSosOpen(false);
            }}
            className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-center space-y-6">
          
          {/* Animated Mic Waveform */}
          <div className="relative flex items-center justify-center py-4">
            {isListening && (
              <div className="absolute w-28 h-28 rounded-full bg-teal-400/30 animate-ping"></div>
            )}
            <button
              onClick={isListening ? handleStopMic : handleStartMic}
              className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all transform active:scale-95 ${
                isListening
                  ? 'bg-red-600 ring-8 ring-red-200 animate-pulse'
                  : 'bg-teal-600 hover:bg-teal-700 hover:scale-105'
              }`}
            >
              {isListening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
            </button>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
              {isListening ? 'Listening for speech...' : 'Tap Microphone to Speak'}
            </p>
            <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
              Supported triggers: "Help me", "Emergency", "Call ambulance", "ನನಗೆ ಸಹಾಯ ಬೇಕು"
            </p>
          </div>

          {/* Transcript Display */}
          {transcript ? (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-left">
              <span className="text-[10px] uppercase font-bold text-slate-400">Heard:</span>
              <p className="text-sm font-semibold text-slate-800 italic mt-0.5">"{transcript}"</p>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-teal-50/50 border border-teal-100 text-[11px] text-teal-900">
              Speak loudly and clearly near your device's microphone.
            </div>
          )}

          {/* Detected Intent & Confirmation Guard */}
          {detectedTrigger && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-left space-y-3 animate-in fade-in">
              <div className="flex items-center space-x-2 text-amber-900 font-extrabold text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>Emergency Keyword Recognized!</span>
              </div>
              <p className="text-xs text-slate-700">
                Action identified: <strong className="text-slate-900 capitalize">{detectedTrigger.replace('_', ' ')}</strong>
              </p>
              
              {/* Mandatory confirmation guard */}
              <div className="pt-2 border-t border-amber-200 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">Confirm to proceed:</span>
                <button
                  onClick={handleConfirmTrigger}
                  className="px-4 py-2 rounded-xl bg-red-600 text-white font-extrabold text-xs shadow hover:bg-red-700 flex items-center space-x-1.5"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Open Emergency SOS Form</span>
                </button>
              </div>
            </div>
          )}

          {/* Test Simulation Buttons (Useful during testing/demo) */}
          <div className="pt-3 border-t border-slate-100 text-left">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Instant Demo Simulators (Click to test):
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleSimulatedTrigger('ನನಗೆ ತುರ್ತು ಸಹಾಯ ಬೇಕು', 'emergency_sos')}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-medium text-slate-800"
              >
                🗣️ "ನನಗೆ ಸಹಾಯ ಬೇಕು" (Kannada)
              </button>
              <button
                onClick={() => handleSimulatedTrigger('Emergency, help me immediately', 'emergency_sos')}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-medium text-slate-800"
              >
                🗣️ "Emergency Help Me" (English)
              </button>
              <button
                onClick={() => handleSimulatedTrigger('Call 108 ambulance', 'call_108')}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-medium text-slate-800"
              >
                🗣️ "Call 108 Ambulance"
              </button>
            </div>
          </div>

          {/* Safety Disclaimer */}
          <p className="text-[10px] text-slate-400 leading-tight">
            Safety Guard: Voice activation will never automatically dial or broadcast without user confirmation.
          </p>

        </div>
      </div>
    </div>
  );
};
