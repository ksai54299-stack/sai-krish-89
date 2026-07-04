import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, LogOut, Command, Wifi, Volume2, Sun, Settings, HelpCircle, ArrowLeft, Send, Sparkles, BrainCircuit, Keyboard, Delete } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SystemState } from "../types";

// Extending window for browser Web Speech Recognition API
declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

interface DashboardScreenProps {
  email: string;
  onLogout: () => void;
  systemState: SystemState;
  onExecuteCommand: (commandText: string) => void;
  assistantSpeech: string;
  isAiThinking: boolean;
}

export default function DashboardScreen({
  email,
  onLogout,
  systemState,
  onExecuteCommand,
  assistantSpeech,
  isAiThinking
}: DashboardScreenProps) {
  const [typedCommand, setTypedCommand] = useState<string>("");
  const [isListening, setIsListening] = useState<boolean>(false);
  const [recognitionError, setRecognitionError] = useState<string>("");
  const [speechStatus, setSpeechStatus] = useState<string>("Ready");
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);
  
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      const rec = new SpeechRecognitionAPI();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => {
        setIsListening(true);
        setSpeechStatus("Listening... speak now");
        setRecognitionError("");
      };

      rec.onresult = (event: any) => {
        const resultText = event.results[0][0].transcript;
        setSpeechStatus(`Captured: "${resultText}"`);
        onExecuteCommand(resultText);
      };

      rec.onerror = (event: any) => {
        console.error("Speech Recognition Error:", event.error);
        setIsListening(false);
        if (event.error === "aborted") {
          // Simply reset status silently as 'aborted' is normal cancellation behavior
          setSpeechStatus("Ready");
          return;
        }
        if (event.error === "no-speech") {
          setSpeechStatus("No speech detected");
          return;
        }
        if (event.error === "not-allowed") {
          setRecognitionError("Microphone permission denied inside iframe. Please type your command below, or open in a new tab for mic input!");
        } else {
          setRecognitionError(`Speech Error: ${event.error}`);
        }
        setSpeechStatus("Error occurred");
      };

      rec.onend = () => {
        setIsListening(false);
        if (speechStatus === "Listening... speak now") {
          setSpeechStatus("Finished listening");
        }
      };

      recognitionRef.current = rec;
    } else {
      setRecognitionError("Web Speech API not natively supported by this browser. Type below to simulate voice inputs!");
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [onExecuteCommand]);

  const toggleSpeechInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setRecognitionError("");
      try {
        recognitionRef.current?.start();
      } catch (err) {
        // If already started, capture error safely
        setIsListening(false);
      }
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedCommand.trim()) return;
    onExecuteCommand(typedCommand);
    setTypedCommand("");
  };

  return (
    <div className="h-full flex flex-col justify-between bg-[#04060c] text-slate-100 p-5 font-sans relative overflow-hidden">
      {/* Laser grids background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,116,144,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(14,116,144,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

      {/* Top bar inside simulated app */}
      <div className="flex items-center justify-between z-10 border-b border-slate-900 pb-3">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></div>
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase">Authenticated Operator</span>
            <div className="text-[11px] font-mono text-cyan-400 font-semibold max-w-[130px] truncate" title={email}>
              {email.split("@")[0]}
            </div>
          </div>
        </div>
        
        <button
          onClick={onLogout}
          className="p-1.5 rounded-lg bg-slate-950 border border-slate-900 text-slate-400 hover:text-rose-400 hover:border-rose-950/50 cursor-pointer transition-colors"
          title="Disconnect Device"
        >
          <LogOut size={13} />
        </button>
      </div>

      {/* Center AI visual orb and waves */}
      <div className="flex-1 flex flex-col items-center justify-center my-4 z-10 relative">
        {/* Animated Cyber Pulsing Orb */}
        <div className="relative h-32 w-32 flex items-center justify-center mb-6">
          {/* Pulsing circles */}
          <motion.div 
            className="absolute h-full w-full rounded-full bg-cyan-500/10 border border-cyan-500/20"
            animate={{ scale: isListening ? [1, 1.3, 1] : [1, 1.08, 1] }}
            transition={{ duration: isListening ? 1.5 : 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute h-4/5 w-4/5 rounded-full bg-indigo-500/10 border border-indigo-500/20"
            animate={{ scale: isAiThinking ? [1, 1.2, 1] : [1, 1.05, 1], rotate: 360 }}
            transition={{ duration: isAiThinking ? 1 : 10, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute h-2/3 w-2/3 rounded-full bg-gradient-to-tr from-cyan-950 to-slate-950 border border-cyan-500/30 flex items-center justify-center shadow-[inset_0_0_15px_rgba(6,182,212,0.4)]">
            {isAiThinking ? (
              <BrainCircuit className="text-cyan-400 animate-pulse" size={32} />
            ) : isListening ? (
              <Mic className="text-cyan-400 animate-bounce" size={32} />
            ) : (
              <Sparkles className="text-cyan-400 animate-pulse" size={28} />
            )}
          </div>
        </div>

        {/* Status display text */}
        <div className="text-center max-w-full px-4 mb-4">
          <p className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest mb-1">
            {isListening ? "KSAI LISTENING" : isAiThinking ? "THINKING..." : "KSAI SECURE STANDBY"}
          </p>
          <p className="text-xs text-slate-300 font-sans line-clamp-2 h-8 leading-relaxed italic">
            {speechStatus}
          </p>
        </div>

        {/* Dynamic Voice Waves */}
        <div className="h-6 flex items-center justify-center gap-1 mb-2">
          {isListening ? (
            Array.from({ length: 9 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-cyan-400 rounded-full"
                animate={{ height: [4, Math.random() * 24 + 6, 4] }}
                transition={{ duration: 0.5 + Math.random() * 0.3, repeat: Infinity, ease: "easeInOut" }}
              />
            ))
          ) : (
            <div className="w-16 bg-slate-900 h-0.5 rounded"></div>
          )}
        </div>

        {/* Text-To-Speech speechbubble area */}
        <AnimatePresence>
          {assistantSpeech && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-cyan-950/20 border border-cyan-900/40 rounded-xl p-3 max-w-full text-center mx-4 mt-2"
            >
              <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">KSAI Core Speech</span>
              <p className="text-[11px] text-slate-300 leading-relaxed font-sans">{assistantSpeech}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Permission / API error Banner if any */}
        {recognitionError && (
          <div className="bg-amber-950/30 border border-amber-900/30 p-2 rounded-lg text-amber-300 text-[10px] mt-4 text-center max-w-full leading-relaxed">
            {recognitionError}
          </div>
        )}
      </div>

      {/* Microphone trigger area and manual text input fallback */}
      <div className="space-y-3 z-10 bg-[#04060c]/80 backdrop-blur-sm pt-2">
        {/* Large prominent trigger mic button - hide when keyboard is open to preserve vertical space */}
        {!showKeyboard && (
          <div className="flex flex-col items-center">
            <button
              onClick={toggleSpeechInput}
              className={`h-16 w-16 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-lg ${
                isListening
                  ? "bg-rose-500 text-white shadow-rose-900/40 scale-105"
                  : "bg-gradient-to-tr from-cyan-600 to-cyan-400 hover:from-cyan-500 hover:to-cyan-300 text-black shadow-cyan-900/30 hover:shadow-cyan-500/40"
              }`}
            >
              {isListening ? <MicOff size={26} className="animate-pulse" /> : <Mic size={26} />}
            </button>
            <span className="text-[10px] font-mono text-slate-500 mt-2 uppercase tracking-widest">
              {isListening ? "TAP TO DISARM" : "TAP TO TALK"}
            </span>
          </div>
        )}

        {/* Virtual On-screen Keyboard */}
        <AnimatePresence>
          {showKeyboard && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: 15 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: 15 }}
              className="bg-slate-950/95 border border-cyan-500/20 rounded-2xl p-3 space-y-2.5 overflow-hidden shadow-[0_0_25px_rgba(6,182,212,0.15)]"
            >
              {/* Quick suggestion prompt keys */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none select-none">
                {["Volume up", "Volume down", "WiFi", "Who is Sai Krish?"].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => setTypedCommand(cmd)}
                    className="text-[10px] font-mono whitespace-nowrap px-2.5 py-1 rounded-lg bg-cyan-950/40 hover:bg-cyan-950/70 text-cyan-400 border border-cyan-800/30 transition-all cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              {/* Key grids */}
              <div className="space-y-1.5 select-none">
                {[
                  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
                  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
                  ["Z", "X", "C", "V", "B", "N", "M"]
                ].map((row, rIdx) => (
                  <div key={rIdx} className="flex justify-center gap-1">
                    {row.map((char) => (
                      <button
                        key={char}
                        type="button"
                        onClick={() => setTypedCommand((prev) => prev + char.toLowerCase())}
                        className="flex-1 max-w-[28px] h-7 flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-800 text-slate-100 font-mono text-xs border border-slate-800/60 active:scale-95 transition-all cursor-pointer"
                      >
                        {char}
                      </button>
                    ))}
                    {rIdx === 2 && (
                      <button
                        type="button"
                        onClick={() => setTypedCommand((prev) => prev.slice(0, -1))}
                        className="px-2 h-7 flex items-center justify-center rounded bg-slate-900/80 hover:bg-rose-950/40 hover:text-rose-400 text-slate-300 font-mono text-xs border border-slate-800/60 active:scale-95 transition-all cursor-pointer"
                        title="Backspace"
                      >
                        <Delete size={12} />
                      </button>
                    )}
                  </div>
                ))}

                {/* Bottom utility controls */}
                <div className="flex justify-center gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => setTypedCommand("")}
                    className="px-3 h-7 flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white font-mono text-[10px] border border-slate-800/60 active:scale-95 transition-all cursor-pointer uppercase tracking-wider"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => setTypedCommand((prev) => prev + " ")}
                    className="flex-1 h-7 flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-800 text-slate-300 font-mono text-xs border border-slate-800/60 active:scale-95 transition-all cursor-pointer"
                  >
                    Space
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowKeyboard(false)}
                    className="px-3 h-7 flex items-center justify-center rounded bg-cyan-950/50 hover:bg-cyan-950/80 text-cyan-400 font-mono text-[10px] border border-cyan-900/50 active:scale-95 transition-all cursor-pointer uppercase tracking-wider"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Manual query textbox */}
        <form onSubmit={handleManualSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={typedCommand}
              onChange={(e) => setTypedCommand(e.target.value)}
              placeholder='Type command: e.g. "Volume up"'
              className="w-full bg-slate-950/90 border border-slate-900 focus:border-cyan-500/70 rounded-xl py-2 pl-3 pr-10 text-xs text-white placeholder:text-slate-600 outline-none transition-all font-mono"
            />
            <button
              type="button"
              onClick={() => setShowKeyboard(!showKeyboard)}
              className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded transition-colors cursor-pointer ${
                showKeyboard ? "text-cyan-400 bg-cyan-950/40" : "text-slate-500 hover:text-slate-300"
              }`}
              title="Toggle On-screen Keyboard"
            >
              <Keyboard size={13} />
            </button>
          </div>
          <button
            type="submit"
            className="px-3 rounded-xl bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/80 transition-all cursor-pointer flex items-center justify-center"
          >
            <Send size={13} />
          </button>
        </form>
      </div>

      {/* Tiny system state indicators at the bottom */}
      <div className="flex items-center justify-around text-[10px] font-mono text-slate-600 border-t border-slate-900 pt-3 mt-2">
        <span className="flex items-center gap-1">
          <Volume2 size={10} />
          Vol: <span className="text-cyan-400">{systemState.volume}%</span>
        </span>
        <span className="flex items-center gap-1">
          <Sun size={10} />
          Bri: <span className="text-cyan-400">{systemState.brightness}%</span>
        </span>
        <span className="flex items-center gap-1">
          <Wifi size={10} />
          Net: <span className="text-cyan-400">{systemState.wifi ? "ON" : "OFF"}</span>
        </span>
        <span className="flex items-center gap-1">
          <Settings size={10} />
          App: <span className="text-cyan-400 truncate max-w-[50px]">{systemState.activeApp}</span>
        </span>
      </div>
    </div>
  );
}
