"use client";

import React, { useEffect, useState } from "react";
import { STATIONS } from "@/data/stations";
import { useAccessibility } from "@/context/AccessibilityContext";
import { StationVisual } from "@/components/StationVisual";
import { VideoGuideModal } from "@/components/VideoGuideModal";
import {
  Volume2,
  Square,
  Video,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Puzzle,
  RotateCcw,
} from "lucide-react";

export function StationExplorer() {
  const {
    activeStationId,
    setActiveStationId,
    station1Stage,
    setStation1Stage,
    sensoryMode,
    focusMode,
    completedStations,
    markStationCompleted,
    isSpeaking,
    speak,
    stopSpeaking,
    setActiveView,
    resetProgress,
  } = useAccessibility();

  const [videoOpen, setVideoOpen] = useState(false);

  const station =
    STATIONS.find((s) => s.id === activeStationId) || STATIONS[0];
  const isCompleted = completedStations.includes(station.id);

  const activeStage =
    station.id === 1 && station.stages
      ? station.stages.find((st) => st.id === station1Stage) ||
        station.stages[0]
      : null;

  // Klavye ok tuşları ile istasyonlar arası geçiş (Erişilebilirlik)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (videoOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight" && activeStationId < 10) {
        setActiveStationId(activeStationId + 1);
      } else if (e.key === "ArrowLeft" && activeStationId > 1) {
        setActiveStationId(activeStationId - 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeStationId, setActiveStationId, videoOpen]);

  const handleCompleteAndNext = () => {
    markStationCompleted(station.id);
    if (station.id < 10) {
      setActiveStationId(station.id + 1);
    } else {
      setActiveView("workshop");
    }
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    if (activeStage) {
      speak(`${activeStage.label}. ${activeStage.text}`);
    } else {
      speak(`${station.title}. ${station.audioText}`);
    }
  };

  const polarityColor = (p?: "positive" | "negative" | "signal") => {
    if (p === "positive") return "var(--color-positive)";
    if (p === "negative") return "var(--color-negative)";
    return "var(--color-signal)";
  };

  return (
    <div className="flex-1 flex flex-col justify-between max-w-6xl mx-auto w-full px-4 py-4 gap-4">
      {/* ORTA ALAN: Sol = Örnek Görsel & Uygulama | Sağ = Açıklamalar, Ses & Video */}
      <main
        className="flex-1 rounded-3xl border-2 p-5 sm:p-7 shadow-sm transition-all flex flex-col justify-center"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-card)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* SOL SÜTUN: Genişletilmiş Etkileşimli Görsel & Uygulama Alanı */}
          <div
            className="lg:col-span-6 rounded-2xl border-2 p-5 sm:p-6 flex flex-col items-center justify-center min-h-[410px] lg:min-h-[470px]"
            style={{
              backgroundColor: "var(--bg-page)",
              borderColor: "var(--border-card)",
            }}
          >
            <div className="w-full flex-1 flex items-center justify-center">
              <StationVisual stationId={station.id} />
            </div>
            {!focusMode && sensoryMode !== "audio" && (
              <p className="text-xs text-center mt-4 opacity-75 font-medium">
                {station.interactionHint}
              </p>
            )}
          </div>

          {/* SAĞ SÜTUN: Başlık, Açıklamalar, Sesli Dinle & Video */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5 py-1">
            <div className="space-y-4">
              {/* İstasyon Rozeti + Metafor */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-extrabold text-white"
                  style={{ backgroundColor: "var(--color-negative)" }}
                >
                  İstasyon {station.id} / 10
                </span>
                {!focusMode && (
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-extrabold"
                    style={{
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--color-positive)",
                    }}
                  >
                    Metafor: {station.metaphor}
                  </span>
                )}
                {isCompleted && (
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: "var(--color-safe)" }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Tamamlandı
                  </span>
                )}
              </div>

              {/* Büyük Başlık */}
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {station.title}
              </h2>

              {/* Ekran Metni (Sadece Ses modunda gizlenir) */}
              {sensoryMode !== "audio" ? (
                <div className="space-y-3">
                  {/* 1. Adım: 4 Aşamalı Pin Seçici + Aşama Açıklaması */}
                  {station.id === 1 && station.stages && activeStage ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {station.stages.map((st) => {
                          const selected = st.id === activeStage.id;
                          return (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => {
                                setStation1Stage(st.id);
                                speak(`${st.label}. ${st.text}`);
                              }}
                              className="px-2 py-1.5 rounded-lg text-xs font-bold border-2 transition cursor-pointer text-center"
                              style={{
                                borderColor: st.color,
                                backgroundColor: selected
                                  ? st.color
                                  : "var(--bg-subtle)",
                                color: selected
                                  ? "#FFFFFF"
                                  : "var(--text-main)",
                              }}
                            >
                              {st.stepNumber}.{" "}
                              {st.id === "gnd"
                                ? "GND"
                                : st.id === "vcc"
                                ? "VCC"
                                : st.id === "digital"
                                ? "Dijital"
                                : "Analog"}
                            </button>
                          );
                        })}
                      </div>

                      <div
                        className="rounded-2xl border-l-4 p-4 sm:p-5 space-y-1.5"
                        style={{
                          backgroundColor: "var(--bg-subtle)",
                          borderLeftColor: activeStage.color,
                        }}
                      >
                        <p
                          className="text-sm font-extrabold"
                          style={{ color: activeStage.color }}
                        >
                          {activeStage.label}
                        </p>
                        <p className="text-base leading-relaxed font-medium">
                          {activeStage.text}
                        </p>
                      </div>
                    </div>
                  ) : station.bulletPoints ? (
                    /* Madde Madde Açıklamalar (2. ve 4. Adım) */
                    <div className="space-y-2.5">
                      <p className="text-sm sm:text-base font-semibold opacity-90">
                        {station.screenText}
                      </p>
                      <ul className="space-y-2">
                        {station.bulletPoints.map((item, idx) => (
                          <li
                            key={idx}
                            className="rounded-xl border-l-4 px-4 py-2.5 text-sm sm:text-base leading-relaxed"
                            style={{
                              backgroundColor: "var(--bg-subtle)",
                              borderLeftColor: polarityColor(item.polarity),
                            }}
                          >
                            <strong
                              className="block text-sm font-extrabold"
                              style={{ color: polarityColor(item.polarity) }}
                            >
                              • {item.label}
                            </strong>
                            <span>{item.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    /* Standart Açıklama Kartı */
                    <div
                      className="rounded-2xl border-l-4 p-4 sm:p-5 text-base sm:text-lg font-medium leading-relaxed"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderLeftColor: "var(--color-positive)",
                      }}
                    >
                      {station.screenText}
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className="rounded-2xl border-2 border-dashed p-4 text-sm opacity-80 text-center"
                  style={{ borderColor: "var(--border-card)" }}
                >
                  <strong>Sadece Ses (İşitsel Mod)</strong> aktif — metinler
                  odaklanman için gizlendi. Aşağıdaki{" "}
                  <strong>Sesli Dinle</strong> düğmesine basabilirsin.
                </div>
              )}
            </div>

            {/* Eylem Düğmeleri: Daha kompakt ve net */}
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2.5">
                {sensoryMode !== "silent" && (
                  <button
                    type="button"
                    onClick={handleSpeak}
                    className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm text-white shadow-sm transition hover:opacity-95 cursor-pointer"
                    style={{
                      backgroundColor: isSpeaking
                        ? "var(--color-signal)"
                        : "var(--color-positive)",
                      color: isSpeaking ? "#1E293B" : "#FFFFFF",
                    }}
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-4 h-4" /> Durdur
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" /> Sesli Dinle
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition hover:opacity-90 cursor-pointer"
                  style={{
                    borderColor: "var(--color-negative)",
                    backgroundColor: "var(--bg-subtle)",
                    color: "var(--text-main)",
                  }}
                >
                  <Video
                    className="w-4 h-4"
                    style={{ color: "var(--color-negative)" }}
                  />
                  Nasıl Bağlanır? (Video)
                </button>
              </div>

              {/* Önceki / Tamamla ve İlerle */}
              <div
                className="flex items-center justify-between gap-2 pt-2.5 border-t"
                style={{ borderColor: "var(--border-card)" }}
              >
                <button
                  type="button"
                  disabled={station.id === 1}
                  onClick={() => setActiveStationId(station.id - 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-bold text-xs sm:text-sm border disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  style={{ borderColor: "var(--border-card)" }}
                >
                  <ChevronLeft className="w-4 h-4" /> Önceki
                </button>

                <button
                  type="button"
                  onClick={handleCompleteAndNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm text-white shadow-sm cursor-pointer transition hover:opacity-95"
                  style={{ backgroundColor: "var(--color-safe)" }}
                >
                  {station.id < 10 ? (
                    <>
                      Tamamla ve Devam Et <ChevronRight className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <Puzzle className="w-4 h-4" /> Sensör & Proje Atölyesine Geç
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ALT BANT: Daha kompakt 1–10 İlerleme Çubuğu */}
      <footer
        aria-label="İstasyon ilerleme çubuğu"
        className="rounded-2xl border px-3.5 py-2 flex flex-wrap items-center justify-between gap-2"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-card)",
        }}
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5 mx-auto sm:mx-0">
          {STATIONS.map((s) => {
            const isActive = s.id === activeStationId;
            const done = completedStations.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveStationId(s.id)}
                aria-label={`İstasyon ${s.id}: ${s.title}${
                  done ? " (Tamamlandı)" : ""
                }`}
                aria-current={isActive ? "step" : undefined}
                title={`${s.id}. ${s.title}`}
                className="rounded-full font-extrabold transition cursor-pointer flex items-center justify-center border-2"
                style={{
                  width: isActive ? "36px" : "30px",
                  height: isActive ? "36px" : "30px",
                  fontSize: isActive ? "14px" : "12px",
                  borderColor: isActive
                    ? "var(--color-signal)"
                    : done
                    ? "var(--color-safe)"
                    : "var(--border-card)",
                  backgroundColor: isActive
                    ? "var(--color-positive)"
                    : done
                    ? "var(--color-safe)"
                    : "var(--bg-subtle)",
                  color: isActive || done ? "#FFFFFF" : "var(--text-main)",
                }}
              >
                {done && !isActive ? "✓" : s.id}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 mx-auto sm:mx-0 text-xs font-bold">
          <span className="opacity-80">
            İlerleme: {completedStations.length} / 10
          </span>
          {completedStations.length > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              title="İlerlemeyi sıfırla"
              className="inline-flex items-center gap-1 opacity-70 hover:opacity-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Sıfırla
            </button>
          )}
        </div>
      </footer>

      {/* Bağlantı Videosu Modalı */}
      {videoOpen && (
        <VideoGuideModal
          key={station.id}
          isOpen={videoOpen}
          onClose={() => setVideoOpen(false)}
          title={`${station.id}. ${station.videoTitle}`}
          videoUrl={station.videoUrl}
          steps={station.videoSteps}
        />
      )}
    </div>
  );
}
