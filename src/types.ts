export type MobileScreen = "LOGIN" | "SIGNUP" | "DASHBOARD";

export interface SystemState {
  volume: number;      // 0 to 100
  brightness: number;  // 0 to 100
  wifi: boolean;
  flashlight: boolean;
  activeApp: string;   // "Home" or app name
  openedApps: string[];
}

export interface IntentLog {
  id: string;
  timestamp: string;
  inputText: string;
  intent: string;
  action: string;
  success: boolean;
  responseSpeech?: string;
  details: string;
}

export interface VoicePreset {
  phrase: string;
  category: "Apps" | "Settings" | "Utility" | "General";
}

export interface CodeSnippet {
  title: string;
  language: string;
  code: string;
  description: string;
}
