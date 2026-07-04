import React from "react";
import { motion } from "motion/react";

interface KsaiLogoProps {
  size?: "sm" | "md" | "lg" | "xl" | number;
  showText?: boolean;
  darkText?: boolean;
  animated?: boolean;
}

export default function KsaiLogo({
  size = "md",
  showText = true,
  darkText = false,
  animated = true
}: KsaiLogoProps) {
  // Determine pixel sizes for the icon
  let iconSizeClass = "h-14 w-14";
  let iconSizePx = 56;
  
  if (typeof size === "number") {
    iconSizePx = size;
    iconSizeClass = "";
  } else {
    switch (size) {
      case "sm":
        iconSizePx = 36;
        iconSizeClass = "h-9 w-9";
        break;
      case "md":
        iconSizePx = 56;
        iconSizeClass = "h-14 w-14";
        break;
      case "lg":
        iconSizePx = 96;
        iconSizeClass = "h-24 w-24";
        break;
      case "xl":
        iconSizePx = 160;
        iconSizeClass = "h-40 w-40";
        break;
    }
  }

  const containerStyle = typeof size === "number" ? { width: iconSizePx, height: iconSizePx } : {};

  // Custom logo SVG
  const logoSvg = (
    <svg
      viewBox="0 0 500 500"
      className="w-full h-full select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* White Card Smooth Radial Gradient */}
        <radialGradient id="whiteCardGrad" cx="30%" cy="20%" r="90%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="85%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </radialGradient>

        {/* Shiny Silver Chrome Highlight */}
        <linearGradient id="silverGrad" x1="110" y1="390" x2="310" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="30%" stopColor="#e2e8f0" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>

        {/* Vibrant Royal Blue and Violet/Indigo Gradient */}
        <linearGradient id="bluePurpleGrad" x1="110" y1="400" x2="310" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="25%" stopColor="#2563eb" />
          <stop offset="50%" stopColor="#4f46e5" />
          <stop offset="75%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#d946ef" />
        </linearGradient>

        {/* Shadow for 3D depth */}
        <filter id="dropShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#000000" floodOpacity="0.22" />
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.12" />
        </filter>
        
        {/* Soft Inner Shadow/Bevel for the Card */}
        <filter id="cardBevel" x="-10%" y="-10%" width="120%" height="120%">
          <feOffset dx="0" dy="2" />
          <feGaussianBlur stdDeviation="2" result="offset-blur" />
          <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
          <feFlood floodColor="black" floodOpacity="0.1" result="color" />
          <feComposite operator="in" in="color" in2="inverse" result="shadow" />
          <feComposite operator="over" in="shadow" in2="SourceGraphic" />
        </filter>
      </defs>

      {/* 1. Squircle White Container with 3D shadow */}
      <rect
        x="15"
        y="15"
        width="470"
        height="470"
        rx="112"
        fill="url(#whiteCardGrad)"
        filter="url(#dropShadow)"
      />
      <rect
        x="15"
        y="15"
        width="470"
        height="470"
        rx="112"
        stroke="#ffffff"
        strokeWidth="3"
        fill="none"
      />

      {/* 2. Bold Geometric Serif "K" in Jet Black */}
      {/* Stem Path */}
      <path
        d="M 125 105 L 205 105 C 190 105, 190 125, 190 145 L 190 355 C 190 375, 190 395, 205 395 L 125 395 C 140 395, 140 375, 140 355 L 140 145 C 140 125, 140 105, 125 105 Z"
        fill="#111827"
      />
      
      {/* Upper Diagonal Arm */}
      <path
        d="M 185 240 L 320 105 L 385 105 C 365 105, 360 120, 345 140 L 212 272 Z"
        fill="#111827"
      />
      
      {/* Lower Diagonal Arm */}
      <path
        d="M 200 250 L 320 395 L 390 395 C 370 395, 360 380, 335 345 L 215 230 Z"
        fill="#111827"
      />

      {/* 3. The Glowing Blue-Violet Swoosh with Silver Bezel */}
      {/* Silver Chrome Outline Base */}
      <path
        d="M 110 401 C 132 376, 238 243, 321 165 C 273 216, 195 322, 110 401 Z"
        fill="url(#silverGrad)"
      />
      {/* Active Royal Blue-Purple Gradient Swoosh */}
      <path
        d="M 114 397 C 134 374, 236 245, 316 169 C 270 218, 195 320, 114 397 Z"
        fill="url(#bluePurpleGrad)"
      />
    </svg>
  );

  const logoContent = animated ? (
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`relative select-none ${iconSizeClass}`}
      style={containerStyle}
    >
      {logoSvg}
    </motion.div>
  ) : (
    <div className={`relative select-none ${iconSizeClass}`} style={containerStyle}>
      {logoSvg}
    </div>
  );

  if (!showText) {
    return logoContent;
  }

  // Large elegant text layout below logo matching user image
  return (
    <div className="flex flex-col items-center">
      {logoContent}
      
      <div 
        className={`flex items-center justify-center font-display font-black uppercase mt-4 select-none tracking-[0.4em] translate-x-[0.2em]`}
        style={{ fontSize: iconSizePx * 0.35 + "px" }}
      >
        <span className={darkText ? "text-slate-900" : "text-white"}>K</span>
        <span className={darkText ? "text-slate-900" : "text-white"}>S</span>
        {/* Customized Greek Lambda for A, styled in bright blue-indigo gradient matching the swoosh */}
        <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent px-0.5">Λ</span>
        <span className={darkText ? "text-slate-900" : "text-white"}>I</span>
      </div>
    </div>
  );
}
