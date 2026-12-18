"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type SensoryMode = "all" | "audio" | "silent";
export type FontSizeMode = "normal" | "large" | "xlarge";
export type AppView = "stations" | "workshop";
export type Station1Stage = "gnd" | "vcc" | "digital" | "analog";

interface AccessibilitySettings {
  sensoryMode: SensoryMode;
  dyslexiaMode: boolean;
  lowLightMode: boolean;
  focusMode: boolean;
  fontSize: FontSizeMode;
  completedStations: number[];
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  sensoryMode: "all",
  dyslexiaMode: false,
  lowLightMode: false,
  focusMode: false,
  fontSize: "normal",
  completedStations: [],
};

const STORAGE_KEY = "arduino-kasifi-a11y-v1";

interface AccessibilityContextValue extends AccessibilitySettings {
  activeStationId: number;
  setActiveStationId: (id: number) => void;
  station1Stage: Station1Stage;
  setStation1Stage: (stage: Station1Stage) => void;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  setSensoryMode: (mode: SensoryMode) => void;
  toggleDyslexiaMode: () => void;
  toggleLowLightMode: () => void;
  toggleFocusMode: () => void;
  cycleFontSize: () => void;
  markStationCompleted: (id: number) => void;
  isSpeaking: boolean;
  speak: (text: string) => void;
  stopSpeaking: () => void;
  playBeep: (frequency?: number, durationMs?: number) => void;
  resetProgress: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
  null
);

export function AccessibilityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, setSettings] =
    useState<AccessibilitySettings>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);
  const [activeStationId, setActiveStationIdState] = useState<number>(1);
  const [station1Stage, setStation1Stage] = useState<Station1Stage>("gnd");
  const [activeView, setActiveView] = useState<AppView>("stations");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const bestTrVoiceRef = useRef<SpeechSynthesisVoice | null>(null);

  // Tarayıcıdaki en akıcı ve doğal Türkçe insan sesini seç
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const pickBestVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const trVoices = voices.filter((v) =>
        v.lang.toLowerCase().startsWith("tr")
      );
      if (trVoices.length === 0) return;

      // Doğal/Online/Neural/Emel/Ahmet/Google Türkçe seslerine öncelik ver
      const scoreVoice = (v: SpeechSynthesisVoice) => {
        const n = v.name.toLowerCase();
        let score = 0;
        if (n.includes("natural") || n.includes("online")) score += 50;
        if (n.includes("emel") || n.includes("ahmet")) score += 40;
        if (n.includes("google")) score += 35;
        if (n.includes("microsoft")) score += 20;
        if (!v.localService) score += 10;
        return score;
      };

      trVoices.sort((a, b) => scoreVoice(b) - scoreVoice(a));
      bestTrVoiceRef.current = trVoices[0];
    };

    pickBestVoice();
    window.speechSynthesis.addEventListener("voiceschanged", pickBestVoice);
    return () => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        pickBestVoice
      );
    };
  }, []);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<AccessibilitySettings>;
          setSettings((prev) => ({ ...prev, ...parsed }));
        }
      } catch {
        // localStorage erişilemiyorsa varsayılanlarla devam et
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // yoksay
    }
  }, [settings, hydrated]);

  // HTML kök sınıflarını tema ayarlarına göre güncelle
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("theme-lowlight", settings.lowLightMode);
    root.classList.toggle("theme-dyslexia", settings.dyslexiaMode);
    root.classList.toggle("focus-mode", settings.focusMode);
    root.classList.remove(
      "font-size-normal",
      "font-size-large",
      "font-size-xlarge"
    );
    root.classList.add(`font-size-${settings.fontSize}`);
  }, [
    settings.lowLightMode,
    settings.dyslexiaMode,
    settings.focusMode,
    settings.fontSize,
  ]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (settings.sensoryMode === "silent") return;
      if (typeof window === "undefined" || !("speechSynthesis" in window))
        return;

      window.speechSynthesis.cancel();
      const cleanedText = text
        .replace(/→/g, " hattından ")
        .replace(/−/g, " eksi ")
        .replace(/\(\+\)/g, " artı ")
        .replace(/\(-\)/g, " eksi ");

      const utterance = new SpeechSynthesisUtterance(cleanedText);
      utterance.lang = "tr-TR";
      utterance.rate = 0.98;
      utterance.pitch = 1.0;

      if (bestTrVoiceRef.current) {
        utterance.voice = bestTrVoiceRef.current;
      } else {
        const voices = window.speechSynthesis.getVoices();
        const trVoice = voices.find((v) =>
          v.lang.toLowerCase().startsWith("tr")
        );
        if (trVoice) utterance.voice = trVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [settings.sensoryMode]
  );

  const playBeep = useCallback(
    (frequency = 880, durationMs = 180) => {
      if (settings.sensoryMode === "silent") return;
      if (typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(frequency, ctx.currentTime);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + durationMs / 1000
        );
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + durationMs / 1000);
      } catch {
        // Ses çalma engellendiyse sessizce geç
      }
    },
    [settings.sensoryMode]
  );

  const setActiveStationId = useCallback(
    (id: number) => {
      stopSpeaking();
      setActiveStationIdState(Math.max(1, Math.min(10, id)));
    },
    [stopSpeaking]
  );

  const setSensoryMode = useCallback(
    (mode: SensoryMode) => {
      if (mode === "silent") stopSpeaking();
      setSettings((prev) => ({ ...prev, sensoryMode: mode }));
    },
    [stopSpeaking]
  );

  const toggleDyslexiaMode = useCallback(() => {
    setSettings((prev) => ({ ...prev, dyslexiaMode: !prev.dyslexiaMode }));
  }, []);

  const toggleLowLightMode = useCallback(() => {
    setSettings((prev) => ({ ...prev, lowLightMode: !prev.lowLightMode }));
  }, []);

  const toggleFocusMode = useCallback(() => {
    setSettings((prev) => ({ ...prev, focusMode: !prev.focusMode }));
  }, []);

  const cycleFontSize = useCallback(() => {
    setSettings((prev) => {
      const order: FontSizeMode[] = ["normal", "large", "xlarge"];
      const next = order[(order.indexOf(prev.fontSize) + 1) % order.length];
      return { ...prev, fontSize: next };
    });
  }, []);

  const markStationCompleted = useCallback((id: number) => {
    setSettings((prev) => {
      if (prev.completedStations.includes(id)) return prev;
      return {
        ...prev,
        completedStations: [...prev.completedStations, id],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setSettings((prev) => ({ ...prev, completedStations: [] }));
  }, []);

  return (
    <AccessibilityContext.Provider
      value={{
        ...settings,
        activeStationId,
        setActiveStationId,
        station1Stage,
        setStation1Stage,
        activeView,
        setActiveView,
        setSensoryMode,
        toggleDyslexiaMode,
        toggleLowLightMode,
        toggleFocusMode,
        cycleFontSize,
        markStationCompleted,
        isSpeaking,
        speak,
        stopSpeaking,
        playBeep,
        resetProgress,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error(
      "useAccessibility must be used inside AccessibilityProvider"
    );
  }
  return ctx;
}
