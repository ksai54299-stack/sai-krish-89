import React, { useState, useEffect } from "react";
import { 
  Wifi, 
  Battery, 
  Signal, 
  ChevronLeft, 
  Youtube, 
  Camera, 
  MessageSquare, 
  Sliders, 
  Music, 
  Chrome,
  Flame,
  User,
  ExternalLink
} from "lucide-react";
import { SystemState } from "../types";

interface PhoneEmulatorProps {
  children: React.ReactNode;
  systemState: SystemState;
  onCloseApp: () => void;
  onVolumePress: (direction: "up" | "down") => void;
}

export default function PhoneEmulator({
  children,
  systemState,
  onCloseApp,
  onVolumePress
}: PhoneEmulatorProps) {
  const [currentTime, setCurrentTime] = useState<string>("12:00");
  const [showVolumeIndicator, setShowVolumeIndicator] = useState<boolean>(false);
  const [webcamStream, setWebcamStream] = useState<MediaStream | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  // Dynamic time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // Display volume indicator brief overlay when volume updates
  useEffect(() => {
    setShowVolumeIndicator(true);
    const timer = setTimeout(() => setShowVolumeIndicator(false), 1800);
    return () => clearTimeout(timer);
  }, [systemState.volume]);

  // Handle webcam when camera app is active
  useEffect(() => {
    if (systemState.activeApp === "camera") {
      navigator.mediaDevices
        .getUserMedia({ video: { width: 300, height: 400 } })
        .then((stream) => {
          setWebcamStream(stream);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.warn("Webcam blocked or unavailable:", err);
        });
    } else {
      if (webcamStream) {
        webcamStream.getTracks().forEach((track) => track.stop());
        setWebcamStream(null);
      }
    }

    return () => {
      if (webcamStream) {
        webcamStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [systemState.activeApp]);

  // Brightness overlay opacity calculation
  // 100% brightness = 0% dark overlay. 0% brightness = 85% dark overlay
  const brightnessOverlayOpacity = Math.max(0, 0.85 - (systemState.brightness / 100) * 0.85);

  return (
    <div className="flex flex-col items-center justify-center p-2 relative" id="phone-emulator-shell">
      {/* Visual Flashlight torch indicator on top/side of phone */}
      {systemState.flashlight && (
        <div className="absolute -top-6 h-12 w-12 bg-yellow-400 rounded-full blur-xl animate-ping opacity-60"></div>
      )}

      {/* Main phone body */}
      <div className="relative bg-[#03060c] border-4 border-slate-800 rounded-[44px] h-[640px] w-[310px] shadow-2xl overflow-hidden flex flex-col ring-8 ring-slate-900/40">
        
        {/* Hardware side button triggers - visual only */}
        <div className="absolute left-[-6px] top-28 h-12 w-[3px] bg-slate-700 rounded-l"></div>
        
        {/* Hardware Volume Buttons */}
        <button 
          onClick={() => onVolumePress("up")}
          className="absolute left-[-6px] top-44 h-10 w-[3px] bg-slate-700 hover:bg-cyan-500 rounded-l active:scale-95 cursor-pointer"
          title="Hardware Volume Up"
        ></button>
        <button 
          onClick={() => onVolumePress("down")}
          className="absolute left-[-6px] top-56 h-10 w-[3px] bg-slate-700 hover:bg-cyan-500 rounded-l active:scale-95 cursor-pointer"
          title="Hardware Volume Down"
        ></button>
        
        {/* Hardware Power Button */}
        <div className="absolute right-[-6px] top-36 h-14 w-[3px] bg-slate-700 rounded-r"></div>

        {/* Dynamic Brightness Overlay (Darkens screen) */}
        <div 
          className="absolute inset-0 bg-black pointer-events-none z-50 transition-all duration-300"
          style={{ opacity: brightnessOverlayOpacity }}
        ></div>

        {/* Dynamic Volume Indicator HUD Slider */}
        {showVolumeIndicator && (
          <div className="absolute top-16 left-4 z-40 bg-slate-950/90 border border-slate-800 rounded-xl py-1.5 px-3 flex items-center gap-2 shadow-lg animate-slideDown">
            <span className="text-[10px] font-mono font-bold text-cyan-400">VOL</span>
            <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-cyan-500 h-full transition-all duration-150"
                style={{ width: `${systemState.volume}%` }}
              ></div>
            </div>
            <span className="text-[10px] font-mono text-white">{systemState.volume}%</span>
          </div>
        )}

        {/* Screen Status Bar */}
        <div className="bg-[#050811] h-10 px-6 pt-3 flex items-center justify-between z-30 select-none border-b border-slate-950">
          <span className="text-[11px] font-semibold text-white font-mono tracking-tight">{currentTime}</span>
          
          {/* Futuristic Dynamic Notch / Dynamic Island */}
          <div className="absolute left-1/2 -translate-x-1/2 top-2 w-[100px] h-[20px] bg-black rounded-full flex items-center justify-center border border-slate-900/40 shadow-inner">
            <div className="h-2 w-2 rounded-full bg-slate-900 absolute right-4"></div>
            <div className="h-1 w-1 rounded-full bg-indigo-950 absolute right-4 animate-pulse"></div>
          </div>

          <div className="flex items-center gap-1.5 text-white">
            <Signal size={12} className="text-slate-300" />
            {systemState.wifi ? (
              <Wifi size={12} className="text-emerald-400" />
            ) : (
              <Wifi size={12} className="text-slate-500" />
            )}
            <Battery size={14} className="text-cyan-400" />
          </div>
        </div>

        {/* Active Screen Content wrapper */}
        <div className="flex-1 relative overflow-hidden bg-black flex flex-col">
          {systemState.activeApp === "Home" ? (
            children
          ) : (
            /* Sub-App Mock viewport display inside simulator */
            <div className="absolute inset-0 z-20 bg-[#080c14] text-white flex flex-col h-full animate-fadeIn font-sans">
              
              {/* App header bar */}
              <div className="bg-[#0c1220] px-4 py-3 flex items-center justify-between border-b border-slate-900">
                <button
                  onClick={onCloseApp}
                  className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors py-1 px-2 rounded hover:bg-slate-900 cursor-pointer"
                >
                  <ChevronLeft size={16} />
                  <span>Exit</span>
                </button>
                <span className="text-xs font-mono font-medium tracking-wider uppercase text-slate-300">
                  {systemState.activeApp}
                </span>
                <div className="w-6"></div>
              </div>

              {/* App client screens */}
              <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-between">
                
                {/* 1. YouTube mockup */}
                {systemState.activeApp === "youtube" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-rose-500 font-display font-bold text-lg mb-2">
                      <Youtube size={24} />
                      <span>YouTube Cyber</span>
                    </div>
                    
                    <div className="bg-slate-950 border border-slate-900 rounded-xl overflow-hidden shadow-md">
                      <div className="h-28 bg-gradient-to-tr from-cyan-900 to-indigo-950 flex items-center justify-center relative">
                        <Flame className="text-cyan-400 animate-pulse" size={32} />
                        <span className="absolute bottom-2 right-2 bg-black/80 text-[9px] font-mono px-1.5 py-0.5 rounded">
                          08:44
                        </span>
                      </div>
                      <div className="p-3">
                        <h4 className="text-xs font-semibold leading-snug">Building KSAI Voice Engine on React Native</h4>
                        <p className="text-[10px] text-slate-500 mt-1">KSAI Core • 12K views • 2 hours ago</p>
                      </div>
                    </div>

                    <div className="bg-slate-950 border border-slate-900 rounded-xl overflow-hidden shadow-md">
                      <div className="h-28 bg-gradient-to-tr from-purple-900 to-slate-950 flex items-center justify-center relative">
                        <Sliders className="text-purple-400" size={32} />
                        <span className="absolute bottom-2 right-2 bg-black/80 text-[9px] font-mono px-1.5 py-0.5 rounded">
                          12:15
                        </span>
                      </div>
                      <div className="p-3">
                        <h4 className="text-xs font-semibold leading-snug">How to Setup Android Accessibility Services for Automation</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Cyber Lab • 8.4K views • 1 day ago</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. WhatsApp mockup */}
                {systemState.activeApp === "whatsapp" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-emerald-400 font-display font-bold text-lg mb-2">
                      <MessageSquare size={20} />
                      <span>KSAI Chat Terminal</span>
                    </div>

                    <div className="space-y-3.5 text-xs">
                      <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl rounded-tl-none">
                        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                          <span className="font-semibold text-emerald-400">Dr. KSAI</span>
                          <span>02:14 AM</span>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Your voice recognition parser is performing beautifully! All secure enclaves are verified.
                        </p>
                      </div>

                      <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl rounded-tr-none ml-6 border-cyan-900/40 bg-cyan-950/10">
                        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                          <span className="font-semibold text-cyan-400">You (Operator)</span>
                          <span>02:15 AM</span>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Confirmed. Launching Android Accessibility background service daemon.
                        </p>
                      </div>

                      <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl rounded-tl-none">
                        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                          <span className="font-semibold text-emerald-400">Lead Architect</span>
                          <span>02:16 AM</span>
                        </div>
                        <p className="text-slate-300 leading-relaxed">
                          Remember to verify AsyncStorage tokens for biometrics test loops.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Camera mockup */}
                {systemState.activeApp === "camera" && (
                  <div className="h-full flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-cyan-400 font-display font-bold text-lg mb-2">
                      <Camera size={20} />
                      <span>KSAI Camera Lens</span>
                    </div>

                    {/* Camera view screen */}
                    <div className="flex-1 bg-black border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center relative min-h-[220px]">
                      {webcamStream ? (
                        <video 
                          ref={videoRef} 
                          autoPlay 
                          playsInline 
                          muted
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover scale-x-[-1]"
                        />
                      ) : (
                        <div className="text-center p-4 space-y-2">
                          <div className="h-10 w-10 border border-dashed border-cyan-500 rounded-full flex items-center justify-center text-cyan-500 mx-auto animate-spin">
                            <Camera size={18} />
                          </div>
                          <p className="text-[10px] font-mono text-cyan-400">NEON LENS GRID ACTIVE</p>
                          <p className="text-[9px] text-slate-500">Enable camera permissions to see active viewfinder feed</p>
                        </div>
                      )}
                      
                      {/* Crosshairs overlay */}
                      <div className="absolute inset-4 border border-cyan-500/10 pointer-events-none flex items-center justify-center">
                        <div className="h-4 w-4 border-t border-l border-cyan-400"></div>
                        <div className="h-4 w-4 border-t border-r border-cyan-400 absolute right-0 top-0"></div>
                        <div className="h-4 w-4 border-b border-l border-cyan-400 absolute left-0 bottom-0"></div>
                        <div className="h-4 w-4 border-b border-r border-cyan-400 absolute right-0 bottom-0"></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-4 mt-4">
                      <div className="h-10 w-10 rounded-full border border-slate-800 bg-slate-900/80"></div>
                      <div className="h-14 w-14 rounded-full border-4 border-white bg-white/10 flex items-center justify-center active:scale-90 transition-all cursor-pointer">
                        <div className="h-10 w-10 bg-white rounded-full"></div>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400">
                        HD
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Settings mockup */}
                {systemState.activeApp === "settings" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-300 font-display font-bold text-lg mb-2">
                      <Sliders size={20} className="text-cyan-400" />
                      <span>Core Control Panel</span>
                    </div>

                    <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl space-y-3 text-xs">
                      <div className="flex justify-between items-center py-1">
                        <span className="text-slate-400">Accessibility Service Daemon</span>
                        <span className="text-emerald-400 font-mono font-bold">RUNNING</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-t border-slate-900">
                        <span className="text-slate-400">SecureStore Biometric Seed</span>
                        <span className="text-cyan-400 font-mono font-bold">INITIALIZED</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-t border-slate-900">
                        <span className="text-slate-400">Hardware Encryption Key</span>
                        <span className="text-slate-400 font-mono">0x9FA8...CC31</span>
                      </div>
                    </div>

                    <div className="bg-slate-950 border border-slate-900 p-4 rounded-xl space-y-4">
                      <div>
                        <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                          <span>Analog Core Brightness</span>
                          <span>{systemState.brightness}%</span>
                        </div>
                        <div className="w-full bg-slate-900 h-2 rounded-full">
                          <div className="bg-amber-400 h-full rounded-full" style={{ width: `${systemState.brightness}%` }}></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                          <span>Master Audio Deck</span>
                          <span>{systemState.volume}%</span>
                        </div>
                        <div className="w-full bg-slate-900 h-2 rounded-full">
                          <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${systemState.volume}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. Spotify mockup */}
                {systemState.activeApp === "spotify" && (
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-[#1DB954] font-display font-bold text-lg mb-2">
                      <Music size={20} />
                      <span>Spotify Neon</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center gap-4 my-2">
                      <div className="h-32 w-32 rounded-2xl bg-gradient-to-tr from-[#1DB954]/20 to-slate-950 border border-[#1DB954]/40 flex items-center justify-center shadow-lg relative overflow-hidden group">
                        <Music className="text-[#1DB954] animate-bounce" size={48} />
                      </div>
                      <div className="text-center">
                        <h4 className="text-sm font-semibold">Ambient AI Synth Wave</h4>
                        <p className="text-[10px] text-slate-500 mt-0.5">KSAI Soundscapes</p>
                      </div>
                    </div>

                    <div className="bg-slate-950 border border-slate-900 p-3 rounded-xl space-y-2">
                      <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                        <div className="bg-[#1DB954] w-2/5 h-full"></div>
                      </div>
                      <div className="flex justify-between text-[9px] text-slate-600 font-mono">
                        <span>01:14</span>
                        <span>03:45</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. Chrome / general apps mockup */}
                {systemState.activeApp === "chrome" && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-cyan-400 font-display font-bold text-lg mb-2">
                      <Chrome size={20} />
                      <span>Chrome Lite</span>
                    </div>

                    <div className="bg-slate-950 border border-slate-900 p-2.5 rounded-xl flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-slate-600 font-mono">https://</span>
                      <span className="text-slate-300 font-mono truncate">ai.studio/build</span>
                    </div>

                    <div className="bg-slate-950 border border-slate-900 p-4 rounded-xl text-center space-y-3">
                      <Sliders size={28} className="text-cyan-500 mx-auto animate-bounce" />
                      <h4 className="text-xs font-semibold">Google AI Studio Build Sandbox</h4>
                      <p className="text-[10px] text-slate-500 leading-relaxed">
                        Full-stack React platform executing compiled Node servers, exposing API gateways and live web sockets.
                      </p>
                      <a 
                        href="https://ai.studio/build" 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold bg-cyan-950 text-cyan-400 border border-cyan-800/40 px-3 py-1.5 rounded-lg hover:bg-cyan-900/60"
                      >
                        <span>Open Dashboard</span>
                        <ExternalLink size={10} />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Home navigation bar indicator in app */}
              <div className="bg-[#080c14] h-8 flex items-center justify-center pb-2">
                <button
                  onClick={onCloseApp}
                  className="w-28 bg-slate-800 hover:bg-slate-700 h-1.5 rounded-full cursor-pointer transition-colors active:scale-95"
                  title="System Home Gesture"
                ></button>
              </div>
            </div>
          )}
        </div>

        {/* Home gesture bar helper overlay on the base of bezel */}
        <div className="bg-[#050811] h-6 flex items-center justify-center pb-2 z-30">
          <button
            onClick={onCloseApp}
            className="w-28 bg-slate-800 hover:bg-slate-700 h-1.5 rounded-full cursor-pointer transition-colors active:scale-95"
            title="System Home Gesture"
          ></button>
        </div>
      </div>
    </div>
  );
}
