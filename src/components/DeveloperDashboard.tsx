import React from "react";
import { SystemState, IntentLog, VoicePreset } from "../types";
import { 
  Volume2, 
  Sun, 
  Wifi, 
  WifiOff, 
  Zap, 
  ZapOff, 
  Activity, 
  CornerDownRight, 
  Layers, 
  Command, 
  Clock, 
  Terminal,
  VolumeX,
  Sparkles
} from "lucide-react";

interface DeveloperDashboardProps {
  systemState: SystemState;
  logs: IntentLog[];
  onTriggerPreset: (presetText: string) => void;
  onClearLogs: () => void;
}

export default function DeveloperDashboard({
  systemState,
  logs,
  onTriggerPreset,
  onClearLogs
}: DeveloperDashboardProps) {

  const presets: VoicePreset[] = [
    { phrase: "Volume up", category: "Settings" },
    { phrase: "Volume down", category: "Settings" },
    { phrase: "Mute sound", category: "Settings" },
    { phrase: "Brighten screen", category: "Settings" },
    { phrase: "Dim screen", category: "Settings" },
    { phrase: "Open YouTube", category: "Apps" },
    { phrase: "Open WhatsApp", category: "Apps" },
    { phrase: "Open Settings", category: "Apps" },
    { phrase: "Close current app", category: "Apps" },
    { phrase: "Turn on flashlight", category: "Utility" },
    { phrase: "Turn off flashlight", category: "Utility" },
    { phrase: "Tell me a joke", category: "General" },
    { phrase: "Who created you?", category: "General" },
    { phrase: "Introduce the KSAI assistant", category: "General" }
  ];

  const categories: ("Apps" | "Settings" | "Utility" | "General")[] = ["Settings", "Apps", "Utility", "General"];

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col h-full overflow-hidden relative" id="dev-dashboard">
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[60px] pointer-events-none"></div>
      
      {/* Title */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-5 relative z-10">
        <div className="flex items-center gap-3">
          <Activity className="text-cyan-400 animate-pulse" size={20} />
          <div>
            <h2 className="text-white font-display font-medium text-base">OS State & Intent Cockpit</h2>
            <p className="text-[10px] text-slate-400">Live companion diagnostics for KSAI integration layer</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></div>
          <span className="text-[10px] font-mono text-emerald-400 tracking-wider font-bold">ACCESSIBILITY_ACTIVE</span>
        </div>
      </div>

      {/* Grid of OS metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {/* Volume */}
        <div className="bg-[#090d16] border border-slate-800/60 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-sans">System Volume</span>
            {systemState.volume === 0 ? <VolumeX size={16} className="text-rose-500" /> : <Volume2 size={16} className="text-cyan-400" />}
          </div>
          <div>
            <div className="text-lg font-mono font-bold text-white mb-1.5">{systemState.volume}%</div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-cyan-500 h-full transition-all duration-300"
                style={{ width: `${systemState.volume}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Brightness */}
        <div className="bg-[#090d16] border border-slate-800/60 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-sans">Screen Brightness</span>
            <Sun size={16} className="text-amber-400" />
          </div>
          <div>
            <div className="text-lg font-mono font-bold text-white mb-1.5">{systemState.brightness}%</div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-amber-400 h-full transition-all duration-300"
                style={{ width: `${systemState.brightness}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Wifi */}
        <div className="bg-[#090d16] border border-slate-800/60 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-sans">Wi-Fi Connection</span>
            {systemState.wifi ? <Wifi size={16} className="text-emerald-400" /> : <WifiOff size={16} className="text-rose-400" />}
          </div>
          <div>
            <div className="text-sm font-display font-semibold text-white mb-1">
              {systemState.wifi ? "CONNECTED" : "OFFLINE"}
            </div>
            <span className="text-[10px] font-mono text-slate-500">SSID: KSAI_Secure_5G</span>
          </div>
        </div>

        {/* Flashlight & App */}
        <div className="bg-[#090d16] border border-slate-800/60 rounded-xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-sans">Flashlight</span>
            {systemState.flashlight ? <Zap size={16} className="text-yellow-400 fill-yellow-400" /> : <ZapOff size={16} className="text-slate-600" />}
          </div>
          <div>
            <div className="text-sm font-display font-semibold text-white mb-1">
              {systemState.flashlight ? "ACTIVE (torch)" : "INACTIVE"}
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              Active: <span className="text-cyan-400">{systemState.activeApp}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Preset trigger section */}
      <div className="mb-6">
        <h3 className="text-xs font-display font-medium text-slate-300 mb-3 flex items-center gap-2">
          <Sparkles size={13} className="text-cyan-400" />
          Quick Simulation Presets (Voice Triggers)
        </h3>
        <div className="space-y-3.5">
          {categories.map((cat) => (
            <div key={cat} className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono uppercase bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-slate-400 w-16 text-center">
                {cat}
              </span>
              <div className="flex flex-wrap gap-1.5 flex-1">
                {presets
                  .filter((p) => p.category === cat)
                  .map((p) => (
                    <button
                      key={p.phrase}
                      onClick={() => onTriggerPreset(p.phrase)}
                      className="text-[11px] font-sans px-2.5 py-1 rounded-md bg-slate-900 hover:bg-cyan-950/40 border border-slate-800/80 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400 transition-all cursor-pointer shadow-sm hover:shadow-cyan-950/20"
                    >
                      "{p.phrase}"
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Apps Remote Interaction Gateway */}
      <div className="mb-6 p-4 rounded-2xl bg-cyan-950/15 border border-cyan-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-400/10 blur-xl pointer-events-none"></div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-display font-semibold text-cyan-400 flex items-center gap-2">
            MOBILE APP CONTROLLER (REMOTE ACCESS)
          </h3>
          <span className="text-[9px] font-mono bg-cyan-950 text-cyan-400 px-1.5 py-0.5 rounded border border-cyan-800/30 uppercase tracking-widest font-bold">
            Live Link
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
          This website establishes an encrypted socket tunnel to control all apps on your mobile device. Click any action below to trigger background intent gestures:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <button
            onClick={() => onTriggerPreset("Open WhatsApp")}
            className="flex items-center justify-between p-2 rounded-lg bg-slate-950 hover:bg-emerald-950/20 border border-slate-900 hover:border-emerald-500/50 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-emerald-500 group-hover:animate-ping shrink-0"></span>
              <span className="text-[11px] font-sans font-medium text-slate-200 group-hover:text-emerald-400 truncate">WhatsApp</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500 group-hover:text-emerald-500 shrink-0 uppercase">Open</span>
          </button>

          <button
            onClick={() => onTriggerPreset("Open YouTube")}
            className="flex items-center justify-between p-2 rounded-lg bg-slate-950 hover:bg-rose-950/20 border border-slate-900 hover:border-rose-500/50 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-rose-500 group-hover:animate-ping shrink-0"></span>
              <span className="text-[11px] font-sans font-medium text-slate-200 group-hover:text-rose-400 truncate">YouTube</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500 group-hover:text-rose-500 shrink-0 uppercase">Open</span>
          </button>

          <button
            onClick={() => onTriggerPreset("Open Spotify")}
            className="flex items-center justify-between p-2 rounded-lg bg-slate-950 hover:bg-emerald-950/20 border border-slate-900 hover:border-emerald-500/50 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-green-500 group-hover:animate-ping shrink-0"></span>
              <span className="text-[11px] font-sans font-medium text-slate-200 group-hover:text-green-400 truncate">Spotify</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500 group-hover:text-green-500 shrink-0 uppercase">Open</span>
          </button>

          <button
            onClick={() => onTriggerPreset("Open Camera")}
            className="flex items-center justify-between p-2 rounded-lg bg-slate-950 hover:bg-cyan-950/20 border border-slate-900 hover:border-cyan-500/50 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-cyan-500 group-hover:animate-ping shrink-0"></span>
              <span className="text-[11px] font-sans font-medium text-slate-200 group-hover:text-cyan-400 truncate">Camera</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500 group-hover:text-cyan-500 shrink-0 uppercase">Open</span>
          </button>

          <button
            onClick={() => onTriggerPreset("Open Settings")}
            className="flex items-center justify-between p-2 rounded-lg bg-slate-950 hover:bg-indigo-950/20 border border-slate-900 hover:border-indigo-500/50 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-indigo-500 group-hover:animate-ping shrink-0"></span>
              <span className="text-[11px] font-sans font-medium text-slate-200 group-hover:text-indigo-400 truncate">Settings</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500 group-hover:text-indigo-500 shrink-0 uppercase">Open</span>
          </button>

          <button
            onClick={() => onTriggerPreset("Close current app")}
            className="flex items-center justify-between p-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-900 hover:border-slate-500 text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-slate-500 group-hover:animate-ping shrink-0"></span>
              <span className="text-[11px] font-sans font-medium text-slate-200 group-hover:text-slate-300 truncate">Home Screen</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500 group-hover:text-slate-300 shrink-0 uppercase">Exit</span>
          </button>
        </div>
      </div>

      {/* Logger / Debug logs */}
      <div className="flex-1 flex flex-col min-h-0 bg-[#060911] border border-slate-800/60 rounded-xl overflow-hidden">
        <div className="bg-[#0a0f1c] px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-cyan-400" />
            <span className="text-xs font-mono font-medium text-slate-300 flex flex-wrap items-center gap-x-1">
              Live Intent Parsing Console by{" "}
              <a 
                href="https://www.instagram.com/stylish_boy_saikrish/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-cyan-400 hover:underline hover:text-cyan-300 transition-colors font-bold"
              >
                stylish boy sai krish
              </a>
            </span>
          </div>
          {logs.length > 0 && (
            <button 
              onClick={onClearLogs}
              className="text-[10px] font-mono text-slate-500 hover:text-cyan-400 transition-colors"
            >
              CLEAR LOGS
            </button>
          )}
        </div>

        {/* Logs container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs">
          {logs.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-1 select-none">
              <Command size={24} className="stroke-[1.5] text-slate-800" />
              <p className="text-[10px]">Await voice or text triggers on the emulator...</p>
            </div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="border-b border-slate-900 pb-3 last:border-0 last:pb-0 space-y-1.5 animate-fadeIn">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Clock size={10} />
                    {log.timestamp}
                  </span>
                  <span className={`px-1.5 py-0.5 rounded-[4px] font-semibold ${
                    log.success ? "bg-emerald-950/40 text-emerald-400 border border-emerald-800/20" : "bg-rose-950/40 text-rose-400 border border-rose-800/20"
                  }`}>
                    {log.success ? "RESOLVED" : "FAILED"}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">INPUT:</span>{" "}
                  <span className="text-white font-medium">"{log.inputText}"</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] bg-slate-950/50 p-2 rounded border border-slate-900">
                  <div>
                    <span className="text-cyan-500">INTENT:</span>{" "}
                    <span className="text-cyan-300 font-bold">{log.intent}</span>
                  </div>
                  <div>
                    <span className="text-amber-500">MAPPED_ACTION:</span>{" "}
                    <span className="text-amber-300">{log.action}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500">PAYLOAD:</span>{" "}
                    <span className="text-slate-400 text-[10px]">{log.details}</span>
                  </div>
                  {log.responseSpeech && (
                    <div className="col-span-2 border-t border-slate-900/60 pt-1 text-emerald-300 text-[10px] flex items-center gap-1">
                      <CornerDownRight size={10} className="text-emerald-500" />
                      <span>TTS RESP: {log.responseSpeech}</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
