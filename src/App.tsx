import React, { useState, useEffect } from "react";
import { SystemState, IntentLog, MobileScreen } from "./types";
import PhoneEmulator from "./components/PhoneEmulator";
import DeveloperDashboard from "./components/DeveloperDashboard";
import LoginScreen from "./components/LoginScreen";
import SignUpScreen from "./components/SignUpScreen";
import DashboardScreen from "./components/DashboardScreen";
import CodeViewer from "./components/CodeViewer";
import KsaiLogo from "./components/KsaiLogo";
import { Terminal, Shield, Sparkles, HelpCircle, ArrowUpRight, Cpu } from "lucide-react";

export default function App() {
  // Authentication & Navigation
  const [screen, setScreen] = useState<MobileScreen>("LOGIN");
  const [operatorEmail, setOperatorEmail] = useState<string>("");
  
  // Simulated Phone System State
  const [systemState, setSystemState] = useState<SystemState>({
    volume: 70,
    brightness: 80,
    wifi: true,
    flashlight: false,
    activeApp: "Home",
    openedApps: [],
  });

  // Debug Cockpit logs
  const [logs, setLogs] = useState<IntentLog[]>([]);

  // AI Voice Assistant State
  const [assistantSpeech, setAssistantSpeech] = useState<string>("");
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);

  // 1. Check persistent login on startup (SecureStore simulation)
  useEffect(() => {
    const isPersistent = localStorage.getItem("ksai_persistent_login");
    const savedEmail = localStorage.getItem("ksai_saved_email");
    if (isPersistent === "true" && savedEmail) {
      setOperatorEmail(savedEmail);
      setScreen("DASHBOARD");
      
      // Auto-greeting
      speakResponse("Operator re-established. Secure KSAI Voice Engine online.");
    }
  }, []);

  // 2. TTS Voice feedback generator helper
  const speakResponse = (text: string) => {
    setAssistantSpeech(text);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.15;
      
      const voices = window.speechSynthesis.getVoices();
      // Try to select Google US English, Samantha, or Zira for clean voice
      const preferredVoice = voices.find(
        (v) =>
          v.lang.startsWith("en") &&
          (v.name.includes("Google") || v.name.includes("Zira") || v.name.includes("Samantha"))
      ) || voices[0];
      
      if (preferredVoice) utterance.voice = preferredVoice;
      window.speechSynthesis.speak(utterance);
    }
  };

  // 3. Central Command Execution Engine (Intent Parser + Action Executor)
  const executeCommand = async (commandText: string) => {
    if (!commandText.trim()) return;

    const normalized = commandText.toLowerCase().trim();
    const timestamp = new Date().toLocaleTimeString();
    const logId = Math.random().toString(36).substring(2, 9);

    let parsedIntent = "AI_QUERY";
    let mappedAction = "Query Gemini Core";
    let statusSuccess = true;
    let ttsResponse = "";
    let payloadDetails = "N/A";

    // Matching local commands to simulate Android Accessibility click maps or iOS links
    if (normalized.includes("open")) {
      const apps = ["youtube", "whatsapp", "settings", "maps", "camera", "spotify", "chrome"];
      let foundApp = "";
      
      for (const app of apps) {
        if (normalized.includes(app)) {
          foundApp = app;
          break;
        }
      }

      if (foundApp) {
        parsedIntent = "OPEN_APP";
        mappedAction = `Open ${foundApp}`;
        payloadDetails = `launchPackage: com.ksai.${foundApp}`;
        ttsResponse = `Launching ${foundApp} app. Custom Accessibility click dispatcher invoked.`;
        
        setSystemState((prev) => ({
          ...prev,
          activeApp: foundApp,
          openedApps: prev.openedApps.includes(foundApp) ? prev.openedApps : [...prev.openedApps, foundApp],
        }));
      } else {
        const customAppName = normalized.replace("open ", "");
        parsedIntent = "OPEN_APP_GENERIC";
        mappedAction = `Open ${customAppName}`;
        payloadDetails = `genericAppIntentSearch: ${customAppName}`;
        ttsResponse = `Searching app list to open ${customAppName}`;
      }
    } 
    else if (
      normalized.includes("close") || 
      normalized.includes("exit") || 
      normalized.includes("go home") || 
      normalized.includes("go to home")
    ) {
      parsedIntent = "CLOSE_APP";
      mappedAction = "Close current app";
      payloadDetails = "activeWindow: com.android.launcher3";
      ttsResponse = "Returning to KSAI voice assistant center.";
      
      setSystemState((prev) => ({
        ...prev,
        activeApp: "Home",
      }));
    } 
    else if (normalized.includes("volume up") || normalized.includes("increase volume") || normalized.includes("louder")) {
      parsedIntent = "VOLUME_UP";
      mappedAction = "Volume Up";
      
      setSystemState((prev) => {
        const nextVol = Math.min(100, prev.volume + 15);
        payloadDetails = `adjustSystemAudioStream: STREAM_MUSIC, delta: +15, current: ${nextVol}%`;
        ttsResponse = `Volume adjusted to ${nextVol} percent.`;
        return { ...prev, volume: nextVol };
      });
    } 
    else if (normalized.includes("volume down") || normalized.includes("decrease volume") || normalized.includes("quieter")) {
      parsedIntent = "VOLUME_DOWN";
      mappedAction = "Volume Down";
      
      setSystemState((prev) => {
        const nextVol = Math.max(0, prev.volume - 15);
        payloadDetails = `adjustSystemAudioStream: STREAM_MUSIC, delta: -15, current: ${nextVol}%`;
        ttsResponse = `Volume reduced to ${nextVol} percent.`;
        return { ...prev, volume: nextVol };
      });
    } 
    else if (normalized.includes("mute") || normalized.includes("silence")) {
      parsedIntent = "VOLUME_MUTE";
      mappedAction = "Mute sound";
      payloadDetails = "setStreamMute: STREAM_MUSIC, true";
      ttsResponse = "Muting device audio.";
      
      setSystemState((prev) => ({ ...prev, volume: 0 }));
    } 
    else if (normalized.includes("unmute")) {
      parsedIntent = "VOLUME_UNMUTE";
      mappedAction = "Unmute sound";
      payloadDetails = "setStreamMute: STREAM_MUSIC, false, level: 50%";
      ttsResponse = "Sound unmuted.";
      
      setSystemState((prev) => ({ ...prev, volume: 50 }));
    } 
    else if (
      normalized.includes("brighten") || 
      normalized.includes("increase brightness") || 
      normalized.includes("brighten screen") || 
      normalized.includes("brighter")
    ) {
      parsedIntent = "BRIGHTNESS_UP";
      mappedAction = "Increase Brightness";
      
      setSystemState((prev) => {
        const nextBri = Math.min(100, prev.brightness + 20);
        payloadDetails = `adjustSystemBrightness: delta: +20, current: ${nextBri}%`;
        ttsResponse = `Screen brightness set to ${nextBri} percent.`;
        return { ...prev, brightness: nextBri };
      });
    } 
    else if (
      normalized.includes("dim") || 
      normalized.includes("decrease brightness") || 
      normalized.includes("dim screen") || 
      normalized.includes("darker")
    ) {
      parsedIntent = "BRIGHTNESS_DOWN";
      mappedAction = "Decrease Brightness";
      
      setSystemState((prev) => {
        const nextBri = Math.max(10, prev.brightness - 20);
        payloadDetails = `adjustSystemBrightness: delta: -20, current: ${nextBri}%`;
        ttsResponse = `Screen brightness lowered to ${nextBri} percent.`;
        return { ...prev, brightness: nextBri };
      });
    } 
    else if (normalized.includes("turn on flashlight") || normalized.includes("flashlight on") || normalized.includes("torch on")) {
      parsedIntent = "FLASHLIGHT_ON";
      mappedAction = "Turn on Flashlight";
      payloadDetails = "cameraManager.setTorchMode: true";
      ttsResponse = "Flashlight enabled.";
      
      setSystemState((prev) => ({ ...prev, flashlight: true }));
    } 
    else if (normalized.includes("turn off flashlight") || normalized.includes("flashlight off") || normalized.includes("torch off")) {
      parsedIntent = "FLASHLIGHT_OFF";
      mappedAction = "Turn off Flashlight";
      payloadDetails = "cameraManager.setTorchMode: false";
      ttsResponse = "Flashlight turned off.";
      
      setSystemState((prev) => ({ ...prev, flashlight: false }));
    } 
    else if (normalized.includes("wifi on") || normalized.includes("turn on wifi")) {
      parsedIntent = "WIFI_ON";
      mappedAction = "Turn on Wi-Fi";
      payloadDetails = "wifiManager.setWifiEnabled: true";
      ttsResponse = "Wi-Fi adapter activated.";
      
      setSystemState((prev) => ({ ...prev, wifi: true }));
    } 
    else if (normalized.includes("wifi off") || normalized.includes("turn off wifi")) {
      parsedIntent = "WIFI_OFF";
      mappedAction = "Turn off Wi-Fi";
      payloadDetails = "wifiManager.setWifiEnabled: false";
      ttsResponse = "Wi-Fi adapter disconnected.";
      
      setSystemState((prev) => ({ ...prev, wifi: false }));
    } 
    else {
      // General voice queries -> Fetch from Server-side Gemini API route!
      setIsAiThinking(true);
      setAssistantSpeech("Consulting Gemini Core Enclave...");
      
      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: commandText,
            systemContext: "You are KSAI, a helpful, high-tech, futuristic mobile voice assistant. Your founder and owner is Sai Krish (also known as stylish boy saikrish). Sai Krish is the founder of KSAI Search AI Agent and KSAI Voice Assistant. He is a young, creative professional from Parigi, India, passionate about Video Editing, Website Design, and Artificial Intelligence. He is active on Instagram (stylish_boy_saikrish), LinkedIn (stylish-boy-sai-krish-world), his website is stylishboysaikrish.blogspot.com, and his email is ksai54299@gmail.com. Answer questions concisely in 1-2 short sentences so it sounds good when spoken aloud."
          }),
        });
        const data = await res.json();
        
        setIsAiThinking(false);

        if (data.error) {
          statusSuccess = false;
          ttsResponse = "Gemini Core could not resolve connection. Please verify API key.";
          payloadDetails = `Gemini Exception: ${data.error}`;
        } else {
          ttsResponse = data.text;
          payloadDetails = `Gemini API response generated. isFallback: ${!!data.isFallback}`;
        }
      } catch (err: any) {
        setIsAiThinking(false);
        statusSuccess = false;
        ttsResponse = "Error connecting to AI service enclave.";
        payloadDetails = `Fetch exception: ${err.message || err}`;
      }
    }

    // Commit voice speech synthesis
    speakResponse(ttsResponse);

    // Update logging debugger cockpit
    const newLog: IntentLog = {
      id: logId,
      timestamp,
      inputText: commandText,
      intent: parsedIntent,
      action: mappedAction,
      success: statusSuccess,
      responseSpeech: ttsResponse,
      details: payloadDetails,
    };

    setLogs((prev) => [newLog, ...prev]);
  };

  const handleLoginSuccess = (email: string) => {
    setOperatorEmail(email);
    setScreen("DASHBOARD");
    speakResponse("Authorization verified. Connecting to KSAI Voice Command Terminal.");
  };

  const handleLogout = () => {
    localStorage.removeItem("ksai_persistent_login");
    setOperatorEmail("");
    setScreen("LOGIN");
    setSystemState({
      volume: 70,
      brightness: 80,
      wifi: true,
      flashlight: false,
      activeApp: "Home",
      openedApps: [],
    });
    setAssistantSpeech("");
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans relative antialiased overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-300 p-6 md:p-8 lg:p-10">
      {/* Visual cyber mesh wallpaper */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.03),transparent_70%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,116,144,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(14,116,144,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>
      
      {/* Top Main companion header - Styled to match the Bento Grid aesthetic */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 border-b border-slate-800 pb-6 gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500 flex items-center gap-4">
            <KsaiLogo size={38} showText={false} animated={true} />
            <span className="italic flex items-center gap-2">
              KSAI <span className="font-light not-italic">VOICE ASSISTANT</span>
            </span>
          </h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest mt-1 pl-[54px]">It's Make Your Mobile Automate</p>
        </div>
        <div className="flex gap-6 text-right">
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-mono tracking-widest">System Status</div>
            <div className="text-emerald-400 text-sm font-mono font-bold">OPTIMIZED</div>
          </div>
          <div className="w-px h-8 bg-slate-800 hidden sm:block"></div>
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-mono tracking-widest">Encryption</div>
            <div className="text-cyan-400 text-sm font-mono font-bold">AES-256 ACTIVE</div>
          </div>
        </div>
      </header>

      {/* Main content container */}
      {screen === "DASHBOARD" ? (
        /* Bento Grid Layout when logged in */
        <main className="flex-1 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: CodeViewer blueprint (accessibility Kotlin & Biometric React Native codes) */}
          <section className="lg:col-span-5 xl:col-span-5 flex flex-col min-h-[500px] h-full" aria-label="Developer Code Blueprints">
            <CodeViewer />
          </section>

          {/* Middle Column: Visual Phone Simulator */}
          <section className="lg:col-span-3 xl:col-span-3 flex items-center justify-center bg-slate-900/40 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-2xl" aria-label="Visual Mobile Simulator">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.04),transparent_70%)] pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[60px] pointer-events-none"></div>
            
            <PhoneEmulator 
              systemState={systemState}
              onCloseApp={() => setSystemState((prev) => ({ ...prev, activeApp: "Home" }))}
              onVolumePress={(dir) => {
                setSystemState((prev) => {
                  const nextVol = dir === "up" ? Math.min(100, prev.volume + 10) : Math.max(0, prev.volume - 10);
                  return { ...prev, volume: nextVol };
                });
              }}
            >
              <DashboardScreen 
                email={operatorEmail}
                onLogout={handleLogout}
                systemState={systemState}
                onExecuteCommand={executeCommand}
                assistantSpeech={assistantSpeech}
                isAiThinking={isAiThinking}
              />
            </PhoneEmulator>
          </section>

          {/* Right Column: Active cockpit logger & quick presets */}
          <section className="lg:col-span-4 xl:col-span-4 flex flex-col min-h-[500px] h-full" aria-label="Active Diagnostics">
            <DeveloperDashboard 
              systemState={systemState}
              logs={logs}
              onTriggerPreset={executeCommand}
              onClearLogs={() => setLogs([])}
            />
          </section>
        </main>
      ) : (
        /* Focused, centered Phone Emulator when logged out (Login / Sign Up) */
        <main className="flex-1 w-full max-w-md mx-auto flex items-center justify-center py-6">
          <section className="w-full flex items-center justify-center bg-slate-900/40 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow-2xl" aria-label="Visual Mobile Simulator">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.04),transparent_70%)] pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[60px] pointer-events-none"></div>
            
            <PhoneEmulator 
              systemState={systemState}
              onCloseApp={() => setSystemState((prev) => ({ ...prev, activeApp: "Home" }))}
              onVolumePress={(dir) => {
                setSystemState((prev) => {
                  const nextVol = dir === "up" ? Math.min(100, prev.volume + 10) : Math.max(0, prev.volume - 10);
                  return { ...prev, volume: nextVol };
                });
              }}
            >
              {screen === "LOGIN" && (
                <LoginScreen 
                  onLoginSuccess={handleLoginSuccess}
                  onNavigateToSignUp={() => setScreen("SIGNUP")}
                  savedEmail={localStorage.getItem("ksai_saved_email") || ""}
                />
              )}
              {screen === "SIGNUP" && (
                <SignUpScreen 
                  onSignUpSuccess={handleLoginSuccess}
                  onNavigateToLogin={() => setScreen("LOGIN")}
                />
              )}
            </PhoneEmulator>
          </section>
        </main>
      )}

      {/* Page Footer styled matching Bento design */}
      <footer className="mt-8 flex flex-col sm:flex-row justify-between items-center border-t border-slate-800/80 pt-6 text-[10px] font-mono text-slate-500 gap-4">
        <div>
          KSAI_LOG::DAEMON_RUNNING_OK // NETWORK_LATENCY: 14ms // POWERED BY GOOGLE AI STUDIO
        </div>
        <div className="flex gap-6">
          <span className="hover:text-cyan-400 cursor-pointer transition-colors">PRIVACY POLICY</span>
          <span className="hover:text-cyan-400 cursor-pointer transition-colors">API DOCS</span>
          <span className="hover:text-cyan-400 cursor-pointer transition-colors">VULNERABILITY REPORT</span>
        </div>
      </footer>
    </div>
  );
}
