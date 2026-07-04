import React, { useState, useEffect } from "react";
import { Shield, Mail, Lock, CheckCircle2, ScanFace, HelpCircle, Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import KsaiLogo from "./KsaiLogo";

interface LoginScreenProps {
  onLoginSuccess: (email: string) => void;
  onNavigateToSignUp: () => void;
  savedEmail?: string;
}

export default function LoginScreen({
  onLoginSuccess,
  onNavigateToSignUp,
  savedEmail = ""
}: LoginScreenProps) {
  const [email, setEmail] = useState<string>(savedEmail || "ksai54299@gmail.com");
  const [password, setPassword] = useState<string>("ksaiPass2026");
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  
  // Biometric scanning simulation state
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanStatus, setScanStatus] = useState<string>("Initializing FaceID Scanner...");
  const [scanProgress, setScanProgress] = useState<number>(0);

  useEffect(() => {
    // Populate with saved email if persistent login token was found
    if (savedEmail) {
      setEmail(savedEmail);
    } else {
      setEmail("ksai54299@gmail.com");
    }
  }, [savedEmail]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in both Email and Password fields.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    // Save persistent settings
    if (rememberMe) {
      localStorage.setItem("ksai_saved_email", email);
      localStorage.setItem("ksai_persistent_login", "true");
    } else {
      localStorage.removeItem("ksai_saved_email");
      localStorage.removeItem("ksai_persistent_login");
    }

    // Direct success callback
    onLoginSuccess(email);
  };

  const handleBiometricTrigger = () => {
    setError("");
    const lastSavedEmail = localStorage.getItem("ksai_saved_email");

    if (!lastSavedEmail) {
      setError("No saved credentials found. Please sign in manually first to register FaceID/TouchID.");
      return;
    }

    // Trigger simulation
    setIsScanning(true);
    setScanProgress(0);
    setScanStatus("Acquiring Biometric Anchor...");

    // Simulate scanning over 3 seconds
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        // Update statuses dynamically
        const nextProgress = prev + 10;
        if (nextProgress === 30) {
          setScanStatus("Parsing Neural Pattern...");
        } else if (nextProgress === 65) {
          setScanStatus("Decrypting iOS Secure Enclave...");
        } else if (nextProgress === 90) {
          setScanStatus("Access Granted!");
        }
        
        return nextProgress;
      });
    }, 220);

    setTimeout(() => {
      setIsScanning(false);
      onLoginSuccess(lastSavedEmail);
    }, 2800);
  };

  return (
    <div className="h-full flex flex-col justify-between bg-[#050811] text-white p-6 select-none relative overflow-hidden font-sans">
      {/* Absolute laser grid decor */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,116,144,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(14,116,144,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

      {/* Header logo */}
      <div className="flex flex-col items-center mt-6 z-10">
        <KsaiLogo size="md" showText={false} />
        <h1 className="text-xl font-display font-bold tracking-wider bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent mt-3">
          KSAI VOICE ASSISTANT
        </h1>
        <p className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase mt-0.5">Secure Core Integration</p>
      </div>

      {/* Form Area */}
      {!isScanning ? (
        <form onSubmit={handleLogin} className="flex-1 flex flex-col justify-center gap-4 my-4 z-10">
          <div>
            <h2 className="text-sm font-display font-semibold text-slate-300 mb-1">Welcome Back Operator</h2>
            <p className="text-[11px] text-slate-500">Authorize connection to voice-command terminal</p>
          </div>

          {error && (
            <div className="bg-rose-950/40 border border-rose-900/40 text-rose-300 text-[11px] p-2.5 rounded-lg flex items-start gap-2">
              <span className="font-bold">!]</span>
              <span>{error}</span>
            </div>
          )}

          {/* Email field */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">Secure Identity (Email)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Mail size={14} />
              </span>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@ksai.ai"
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-9 text-xs placeholder:text-slate-600 text-white outline-none transition-all focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] font-mono"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">Pass-Phrase (Password)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock size={14} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-9 text-xs placeholder:text-slate-600 text-white outline-none transition-all focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Persistent Login & Help */}
          <div className="flex items-center justify-between text-[11px]">
            <label className="flex items-center gap-2 text-slate-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-800 text-cyan-500 focus:ring-0 focus:ring-offset-0 bg-slate-950 cursor-pointer"
              />
              <span>Keep connection alive (SecureStore)</span>
            </label>
            <button
              type="button"
              onClick={() => {
                setEmail("ksai54299@gmail.com");
                setPassword("ksaiPass2026");
                setRememberMe(true);
              }}
              className="text-cyan-500 hover:underline flex items-center gap-1 font-mono text-[10px]"
            >
              <HelpCircle size={10} />
              Demo Auth
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-2 mt-2">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-black font-display font-bold text-xs py-2.5 rounded-xl cursor-pointer shadow-lg shadow-cyan-900/20 active:scale-98 transition-all"
            >
              ESTABLISH CONNECTION
            </button>

            {/* Biometric trigger */}
            <button
              type="button"
              onClick={handleBiometricTrigger}
              className="w-full bg-[#0a0f1d] hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-400 font-sans text-xs py-2 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 active:scale-98"
            >
              <ScanFace size={15} className="text-cyan-400 animate-pulse" />
              <span>Biometric Autoload (FaceID)</span>
            </button>
          </div>
        </form>
      ) : (
        /* Biometric Scanning overlay screen inside the mobile app */
        <div className="flex-1 flex flex-col items-center justify-center z-20">
          <div className="relative h-32 w-32 rounded-full border-2 border-dashed border-cyan-800 flex items-center justify-center mb-6">
            <div className="absolute inset-0 bg-cyan-900/5 rounded-full filter blur-md"></div>
            {/* Green Scanning Laser Line */}
            <motion.div 
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_rgba(34,211,238,0.8)] z-10"
              initial={{ top: "10%" }}
              animate={{ top: "90%" }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.4, ease: "easeInOut" }}
            />
            <ScanFace className="text-cyan-400 animate-pulse" size={56} />
          </div>
          <div className="text-center space-y-2">
            <p className="text-xs font-mono text-cyan-400 tracking-wider font-semibold uppercase">{scanStatus}</p>
            <div className="w-40 bg-slate-900 h-1 rounded-full mx-auto overflow-hidden">
              <div 
                className="bg-cyan-500 h-full transition-all duration-200" 
                style={{ width: `${scanProgress}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-500 font-mono">ENCLAVE SECURED PORT: 443</p>
          </div>
        </div>
      )}

      {/* Footer Navigation link */}
      <div className="text-center z-10 pb-4">
        <p className="text-slate-500 text-xs">
          New operator?{" "}
          <button
            type="button"
            onClick={onNavigateToSignUp}
            className="text-cyan-400 hover:text-cyan-300 font-semibold hover:underline cursor-pointer"
          >
            Register secure account
          </button>
        </p>
      </div>
    </div>
  );
}
