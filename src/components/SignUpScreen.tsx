import React, { useState } from "react";
import { Shield, Mail, Lock, CheckCircle2, ArrowLeft } from "lucide-react";
import KsaiLogo from "./KsaiLogo";

interface SignUpScreenProps {
  onSignUpSuccess: (email: string) => void;
  onNavigateToLogin: () => void;
}

export default function SignUpScreen({
  onSignUpSuccess,
  onNavigateToLogin
}: SignUpScreenProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password || !confirmPassword) {
      setError("Please fill in all requested fields.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password phrase must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password entries do not match.");
      return;
    }

    // Successfully "registered" - save to localStorage
    localStorage.setItem("ksai_saved_email", email);
    localStorage.setItem("ksai_persistent_login", "true");
    setSuccess(true);

    setTimeout(() => {
      onSignUpSuccess(email);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col justify-between bg-[#050811] text-white p-6 select-none relative overflow-hidden font-sans">
      {/* Absolute background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,116,144,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(14,116,144,0.04)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

      {/* Back button */}
      <div className="z-10 mt-2">
        <button
          onClick={onNavigateToLogin}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors py-1 px-2 rounded-lg hover:bg-slate-900/50 cursor-pointer"
        >
          <ArrowLeft size={13} />
          <span>Back to Authorization</span>
        </button>
      </div>

      {/* Main Logo & Title */}
      <div className="flex flex-col items-center z-10">
        <KsaiLogo size={48} showText={false} />
        <h1 className="text-lg font-display font-bold tracking-wider text-white mt-3">REGISTER CORE</h1>
        <p className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase mt-0.5">Operator Authorization Setup</p>
      </div>

      {/* Form Area */}
      {success ? (
        <div className="flex-1 flex flex-col items-center justify-center z-10 text-center gap-3">
          <div className="h-12 w-12 rounded-full bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 size={24} className="animate-bounce" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-emerald-400">Identity Provisioned!</h3>
            <p className="text-[11px] text-slate-400 mt-1 font-mono">Redirecting to voice dashboard...</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-center gap-3 my-4 z-10">
          {error && (
            <div className="bg-rose-950/40 border border-rose-900/40 text-rose-300 text-[11px] p-2.5 rounded-lg">
              {error}
            </div>
          )}

          {/* Email input */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Mail size={14} />
              </span>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@ksai.com"
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-9 text-xs text-white outline-none font-mono"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Passphrase (min 6 chars)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock size={14} />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-9 text-xs text-white outline-none font-mono"
              />
            </div>
          </div>

          {/* Confirm Password input */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Verify Passphrase</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock size={14} />
              </span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••"
                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl py-2 px-9 text-xs text-white outline-none font-mono"
              />
            </div>
          </div>

          {/* Action button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-display font-semibold text-xs py-2.5 rounded-xl cursor-pointer shadow-lg active:scale-98 transition-all mt-2"
          >
            PROVISION SECURITY CREDENTIALS
          </button>
        </form>
      )}

      {/* Footer */}
      <div className="text-center z-10 pb-4">
        <p className="text-slate-500 text-xs">
          Already registered?{" "}
          <button
            type="button"
            onClick={onNavigateToLogin}
            className="text-cyan-400 hover:text-cyan-300 font-semibold hover:underline cursor-pointer"
          >
            Log in now
          </button>
        </p>
      </div>
    </div>
  );
}
