"use client";

import React from "react";
import { useAccessibility, SensoryMode } from "@/context/AccessibilityContext";
import {
  Volume2,
  VolumeX,
  Headphones,
  Type,
  BookOpen,
  Moon,
  Focus,
  Cpu,
  Puzzle,
} from "lucide-react";

export function AccessibilityBar() {
  const {
    sensoryMode,
    setSensoryMode,
    dyslexiaMode,
    toggleDyslexiaMode,
    lowLightMode,
    toggleLowLightMode,
    focusMode,
    toggleFocusMode,
    fontSize,
    cycleFontSize,
    activeView,
    setActiveView,
  } = useAccessibility();

  const sensoryOptions: {
    id: SensoryMode;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "all",
      label: "Hepsi Açık",
      icon: <Volume2 className="w-4 h-4" />,
    },
    {
      id: "audio",
      label: "Sadece Ses",
      icon: <Headphones className="w-4 h-4" />,
    },
    {
      id: "silent",
      label: "Sessiz Mod",
      icon: <VolumeX className="w-4 h-4" />,
    },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b-2 backdrop-blur-md"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-card)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Sol: Uygulama Başlığı & Bölüm Geçişi */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold shadow-sm"
              style={{ backgroundColor: "var(--color-positive)" }}
              aria-hidden="true"
            >
              <Cpu className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold leading-tight">
                Arduino Kaşifi
              </h1>
              {!focusMode && (
                <p className="text-xs opacity-75 hidden sm:block">
                  Kapsayıcı Elektronik İnfografiği
                </p>
              )}
            </div>
          </div>

          {/* 10 İstasyon / Sensör & Proje Atölyesi Geçişi */}
          <nav
            aria-label="Ana bölümler"
            className="flex items-center rounded-xl p-1 border"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border-card)",
            }}
          >
            <button
              type="button"
              onClick={() => setActiveView("stations")}
              className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-1.5"
              style={{
                backgroundColor:
                  activeView === "stations"
                    ? "var(--color-negative)"
                    : "transparent",
                color:
                  activeView === "stations" ? "#FFFFFF" : "var(--text-main)",
              }}
            >
              <Cpu className="w-4 h-4" />
              10 İstasyon
            </button>
            <button
              type="button"
              onClick={() => setActiveView("workshop")}
              className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer flex items-center gap-1.5"
              style={{
                backgroundColor:
                  activeView === "workshop"
                    ? "var(--color-positive)"
                    : "transparent",
                color:
                  activeView === "workshop" ? "#FFFFFF" : "var(--text-main)",
              }}
            >
              <Puzzle className="w-4 h-4" />
              Sensör & Proje Atölyesi
            </button>
          </nav>
        </div>

        {/* Sağ: Erişilebilirlik Kontrol Çubuğu */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="toolbar"
          aria-label="Erişilebilirlik ayarları"
        >
          {/* Duyusal Mod Seçici */}
          <div
            className="flex items-center rounded-xl p-1 border"
            style={{
              backgroundColor: "var(--bg-subtle)",
              borderColor: "var(--border-card)",
            }}
          >
            {sensoryOptions.map((opt) => {
              const active = sensoryMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSensoryMode(opt.id)}
                  aria-pressed={active}
                  title={opt.label}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                  style={{
                    backgroundColor: active
                      ? "var(--color-positive)"
                      : "transparent",
                    color: active ? "#FFFFFF" : "var(--text-main)",
                  }}
                >
                  {opt.icon}
                  <span className="hidden md:inline">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Yazı Boyutu */}
          <button
            type="button"
            onClick={cycleFontSize}
            title={`Yazı Boyutu: ${fontSize}`}
            aria-label={`Yazı boyutunu değiştir, şu an ${fontSize}`}
            className="px-3 py-2 rounded-xl border-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
            style={{
              borderColor:
                fontSize !== "normal"
                  ? "var(--color-signal)"
                  : "var(--border-card)",
              backgroundColor: "var(--bg-subtle)",
            }}
          >
            <Type className="w-4 h-4" />
            <span className="hidden sm:inline">
              {fontSize === "normal"
                ? "A"
                : fontSize === "large"
                ? "A+"
                : "A++"}
            </span>
          </button>

          {/* Disleksi Dostu Tema */}
          <button
            type="button"
            onClick={toggleDyslexiaMode}
            aria-pressed={dyslexiaMode}
            title="Disleksi Dostu Tema"
            className="px-3 py-2 rounded-xl border-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
            style={{
              borderColor: dyslexiaMode
                ? "var(--color-signal)"
                : "var(--border-card)",
              backgroundColor: dyslexiaMode
                ? "var(--color-signal)"
                : "var(--bg-subtle)",
              color: dyslexiaMode ? "#1E293B" : "var(--text-main)",
            }}
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden lg:inline">Disleksi</span>
          </button>

          {/* Düşük Işık / Hassasiyet Modu */}
          <button
            type="button"
            onClick={toggleLowLightMode}
            aria-pressed={lowLightMode}
            title="Düşük Işık / Hassasiyet Modu"
            className="px-3 py-2 rounded-xl border-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
            style={{
              borderColor: lowLightMode
                ? "var(--color-negative)"
                : "var(--border-card)",
              backgroundColor: lowLightMode
                ? "var(--color-negative)"
                : "var(--bg-subtle)",
              color: lowLightMode ? "#FFFFFF" : "var(--text-main)",
            }}
          >
            <Moon className="w-4 h-4" />
            <span className="hidden lg:inline">Düşük Işık</span>
          </button>

          {/* Odak / Dikkat Dostu Mod */}
          <button
            type="button"
            onClick={toggleFocusMode}
            aria-pressed={focusMode}
            title="Odak / Dikkat Dostu Mod"
            className="px-3 py-2 rounded-xl border-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
            style={{
              borderColor: focusMode
                ? "var(--color-safe)"
                : "var(--border-card)",
              backgroundColor: focusMode
                ? "var(--color-safe)"
                : "var(--bg-subtle)",
              color: focusMode ? "#FFFFFF" : "var(--text-main)",
            }}
          >
            <Focus className="w-4 h-4" />
            <span className="hidden lg:inline">Odak</span>
          </button>
        </div>
      </div>
    </header>
  );
}
