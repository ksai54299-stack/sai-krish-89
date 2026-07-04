import React from "react";
import { 
  Instagram, 
  Linkedin, 
  Globe, 
  User, 
  Sparkles, 
  Cpu,
  Mail
} from "lucide-react";

export default function CodeViewer() {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full relative" id="code-viewer-container">
      {/* Glow highlight for Bento styling */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[60px] pointer-events-none"></div>
      
      {/* Header */}
      <div className="bg-slate-950/40 px-6 py-4 border-b border-slate-800/80 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <User className="text-cyan-400" size={18} />
          <h2 className="text-white font-display font-medium text-base">KSAI Founder & Owner Profile</h2>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider bg-cyan-950/50 text-cyan-400 border border-cyan-800/30 px-2.5 py-1 rounded">
          Authorized Core
        </span>
      </div>

      {/* Main Content: Sai Krish Founder Bento Layout */}
      <div className="relative flex-1 bg-[#05070c] overflow-auto flex flex-col p-6 text-slate-100 justify-between space-y-6">
        {/* Founder Greeting Bento Block */}
        <div className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl relative overflow-hidden flex flex-col md:flex-row gap-5 items-start">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 blur-xl pointer-events-none"></div>
          
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center text-slate-950 text-2xl font-black shrink-0 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            SK
          </div>
          
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-white text-lg font-bold tracking-tight">Sai Krish</h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/30 uppercase tracking-widest font-bold">
                Founder & Owner
              </span>
            </div>
            <p className="text-xs text-slate-400 italic">"stylish boy saikrish" / "stylish stylish boy saikrish"</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Sai Krish is the founder and owner of KSAI Search AI Agent and KSAI Voice Assistant. He is a young, creative professional from Parigi, India, passionate about Video Editing, Website Design, and Artificial Intelligence. He is highly active and famous on Instagram and LinkedIn. Contact: <span className="text-cyan-400 font-mono">ksai54299@gmail.com</span>
            </p>
          </div>
        </div>

        {/* Role & Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-950/40 border border-slate-900 p-4 rounded-xl space-y-2">
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-semibold">Active Developments</span>
            <h5 className="text-xs font-semibold text-white">Neural Core Engines</h5>
            <ul className="text-xs text-slate-400 space-y-1.5 list-disc pl-4">
              <li>KSAI Voice Assistant</li>
              <li>KSAI Search AI Agent</li>
            </ul>
          </div>

          <div className="bg-slate-950/40 border border-slate-900 p-4 rounded-xl space-y-2">
            <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest font-semibold">Technical Passions</span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[10px] bg-slate-900 px-2 py-1 rounded text-slate-300 border border-slate-800">Video Editing</span>
              <span className="text-[10px] bg-slate-900 px-2 py-1 rounded text-slate-300 border border-slate-800">Website Design</span>
              <span className="text-[10px] bg-slate-900 px-2 py-1 rounded text-slate-300 border border-slate-800">AI Agents</span>
            </div>
          </div>
        </div>

        {/* Social Connect Bento Block */}
        <div className="bg-slate-900/30 border border-slate-800/50 p-5 rounded-2xl space-y-4">
          <h5 className="text-xs font-semibold text-white tracking-wider uppercase font-mono text-center flex items-center justify-center gap-1.5">
            <Sparkles size={12} className="text-cyan-400" />
            Connect With Sai Krish
            <Sparkles size={12} className="text-cyan-400" />
          </h5>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <a 
              href="https://www.instagram.com/stylish_boy_saikrish" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-pink-600/10 to-purple-600/10 hover:from-pink-600/20 hover:to-purple-600/20 border border-pink-500/20 hover:border-pink-500/50 text-slate-200 hover:text-white transition-all text-xs font-medium cursor-pointer"
            >
              <Instagram size={14} className="text-pink-400 shrink-0" />
              <span className="truncate">Instagram</span>
            </a>
            
            <a 
              href="https://www.linkedin.com/in/stylish-boy-sai-krish-world" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600/10 to-cyan-600/10 hover:from-blue-600/20 hover:to-cyan-600/20 border border-blue-500/20 hover:border-blue-500/50 text-slate-200 hover:text-white transition-all text-xs font-medium cursor-pointer"
            >
              <Linkedin size={14} className="text-blue-400 shrink-0" />
              <span className="truncate">LinkedIn</span>
            </a>
            
            <a 
              href="http://stylishboysaikrish.blogspot.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600/10 to-orange-600/10 hover:from-amber-600/20 hover:to-orange-600/20 border border-amber-500/20 hover:border-amber-500/50 text-slate-200 hover:text-white transition-all text-xs font-medium cursor-pointer"
            >
              <Globe size={14} className="text-amber-400 shrink-0" />
              <span className="truncate">Website</span>
            </a>

            <a 
              href="mailto:ksai54299@gmail.com" 
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-600/10 to-indigo-600/10 hover:from-cyan-600/20 hover:to-indigo-600/20 border border-cyan-500/20 hover:border-cyan-500/50 text-slate-200 hover:text-white transition-all text-xs font-medium cursor-pointer"
            >
              <Mail size={14} className="text-cyan-400 shrink-0" />
              <span className="truncate">Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
