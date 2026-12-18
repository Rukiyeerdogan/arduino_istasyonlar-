"use client";

import React, { useEffect, useState } from "react";
import {
  ExtensionModule,
  ModuleCategory,
  PinConnection,
  STARTER_MODULES,
} from "@/data/modules";
import { useAccessibility } from "@/context/AccessibilityContext";
import { VideoGuideModal } from "@/components/VideoGuideModal";
import {
  Plus,
  Cpu,
  Sparkles,
  Volume2,
  Square,
  Video,
  Trash2,
  Download,
  ArrowLeft,
  X,
} from "lucide-react";

const CUSTOM_MODULES_KEY = "arduino-kasifi-custom-modules-v1";

export function SensorProjectWorkshop() {
  const { sensoryMode, speak, stopSpeaking, isSpeaking, setActiveView } =
    useAccessibility();

  const [customModules, setCustomModules] = useState<ExtensionModule[]>([]);
  const [filter, setFilter] = useState<"all" | ModuleCategory>("all");
  const [showBuilder, setShowBuilder] = useState(false);
  const [videoTarget, setVideoTarget] = useState<ExtensionModule | null>(null);

  // Form state
  const [category, setCategory] = useState<ModuleCategory>("sensor");
  const [title, setTitle] = useState("");
  const [metaphor, setMetaphor] = useState("");
  const [difficulty, setDifficulty] = useState<"Kolay" | "Orta">("Kolay");
  const [screenText, setScreenText] = useState("");
  const [audioText, setAudioText] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [pinPositive, setPinPositive] = useState("VCC (+) → Arduino 5V (+)");
  const [pinNegative, setPinNegative] = useState("GND (−) → Arduino GND (−)");
  const [pinSignal, setPinSignal] = useState("Sinyal → Dijital Pin 7");

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = localStorage.getItem(CUSTOM_MODULES_KEY);
        if (saved) {
          setCustomModules(JSON.parse(saved) as ExtensionModule[]);
        }
      } catch {
        // yoksay
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const saveCustomModules = (next: ExtensionModule[]) => {
    setCustomModules(next);
    try {
      localStorage.setItem(CUSTOM_MODULES_KEY, JSON.stringify(next));
    } catch {
      // yoksay
    }
  };

  const allModules = [...STARTER_MODULES, ...customModules];
  const visibleModules =
    filter === "all"
      ? allModules
      : allModules.filter((m) => m.category === filter);

  const handleAddModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !screenText.trim()) return;

    const connections: PinConnection[] = [];
    if (pinPositive.trim()) {
      const [from, to] = pinPositive.split("→").map((s) => s.trim());
      connections.push({
        from: from || pinPositive,
        to: to || "5V (+)",
        polarity: "positive",
      });
    }
    if (pinNegative.trim()) {
      const [from, to] = pinNegative.split("→").map((s) => s.trim());
      connections.push({
        from: from || pinNegative,
        to: to || "GND (−)",
        polarity: "negative",
      });
    }
    if (pinSignal.trim()) {
      const [from, to] = pinSignal.split("→").map((s) => s.trim());
      connections.push({
        from: from || pinSignal,
        to: to || "Dijital/Analog Pin",
        polarity: "signal",
      });
    }

    const newMod: ExtensionModule = {
      id: `custom-${Date.now()}`,
      category,
      title: title.trim(),
      metaphor: metaphor.trim() || "Yeni Keşif",
      difficulty,
      screenText: screenText.trim(),
      audioText: audioText.trim() || screenText.trim(),
      videoUrl: videoUrl.trim(),
      connections,
      isCustom: true,
    };

    saveCustomModules([...customModules, newMod]);
    setTitle("");
    setMetaphor("");
    setScreenText("");
    setAudioText("");
    setVideoUrl("");
    setShowBuilder(false);
  };

  const handleDeleteCustom = (id: string) => {
    saveCustomModules(customModules.filter((m) => m.id !== id));
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(customModules, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "eklenen-sensor-ve-projeler.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const polarityColor = (p: PinConnection["polarity"]) => {
    if (p === "positive") return "var(--color-positive)";
    if (p === "negative") return "var(--color-negative)";
    return "var(--color-signal)";
  };

  return (
    <section className="max-w-6xl mx-auto w-full px-4 py-6 space-y-6">
      {/* Üst Başlık & Eylemler */}
      <div
        className="rounded-2xl border-2 p-5 flex flex-wrap items-center justify-between gap-4"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-card)",
        }}
      >
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setActiveView("stations")}
            className="inline-flex items-center gap-1.5 text-xs font-bold opacity-80 hover:opacity-100 cursor-pointer mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> 10 İstasyonlu Temel Eğitime Dön
          </button>
          <h2 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
            <Sparkles
              className="w-6 h-6"
              style={{ color: "var(--color-positive)" }}
            />
            Sensör & Proje Atölyesi
          </h2>
          <p className="text-sm opacity-80">
            10 temel adımı tamamladıktan sonra yeni sensörler ve birleşik
            projeler ekleyebileceğin genişletilebilir alan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {customModules.length > 0 && (
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold cursor-pointer"
              style={{
                borderColor: "var(--border-card)",
                backgroundColor: "var(--bg-subtle)",
              }}
            >
              <Download className="w-4 h-4" />
              Eklediklerimi İndir (JSON)
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowBuilder(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white shadow-sm cursor-pointer"
            style={{ backgroundColor: "var(--color-positive)" }}
          >
            <Plus className="w-5 h-5" />
            Yeni Sensör / Proje Ekle
          </button>
        </div>
      </div>

      {/* Filtre Sekmeleri */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: `Tümü (${allModules.length})` },
            {
              id: "sensor",
              label: `Sensörler (${
                allModules.filter((m) => m.category === "sensor").length
              })`,
            },
            {
              id: "project",
              label: `Projeler (${
                allModules.filter((m) => m.category === "project").length
              })`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className="px-4 py-2 rounded-xl text-sm font-bold border-2 cursor-pointer transition"
            style={{
              borderColor:
                filter === tab.id
                  ? "var(--color-negative)"
                  : "var(--border-card)",
              backgroundColor:
                filter === tab.id
                  ? "var(--color-negative)"
                  : "var(--bg-card)",
              color: filter === tab.id ? "#FFFFFF" : "var(--text-main)",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Modül Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleModules.map((mod) => (
          <article
            key={mod.id}
            className="rounded-2xl border-2 p-5 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-card)",
            }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-extrabold text-white"
                  style={{
                    backgroundColor:
                      mod.category === "sensor"
                        ? "var(--color-negative)"
                        : "var(--color-safe)",
                  }}
                >
                  {mod.category === "sensor" ? "Sensör" : "Proje"} •{" "}
                  {mod.difficulty}
                </span>

                {mod.isCustom && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCustom(mod.id)}
                    title="Bu modülü sil"
                    aria-label={`${mod.title} modülünü sil`}
                    className="p-1.5 rounded-lg text-xs opacity-70 hover:opacity-100 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div>
                <h3 className="text-lg font-extrabold">{mod.title}</h3>
                <p
                  className="text-xs font-bold mt-0.5"
                  style={{ color: "var(--color-positive)" }}
                >
                  Metafor: {mod.metaphor}
                </p>
              </div>

              {sensoryMode !== "audio" && (
                <p className="text-sm leading-relaxed opacity-90">
                  {mod.screenText}
                </p>
              )}

              {/* Pin Bağlantı Özeti */}
              <div className="space-y-1.5 pt-1">
                {mod.connections.map((conn, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs font-mono px-2.5 py-1.5 rounded-lg border"
                    style={{
                      borderColor: polarityColor(conn.polarity),
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  >
                    <span className="font-bold">{conn.from}</span>
                    <span>→</span>
                    <span>{conn.to}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alt Düğmeler: Dinle + Video */}
            <div className="flex flex-wrap gap-2 pt-2">
              {sensoryMode !== "silent" && (
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking
                      ? stopSpeaking()
                      : speak(`${mod.title}. ${mod.audioText}`)
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white cursor-pointer"
                  style={{ backgroundColor: "var(--color-positive)" }}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-3.5 h-3.5" /> Durdur
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" /> Dinle
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => setVideoTarget(mod)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border-2 cursor-pointer"
                style={{
                  borderColor: "var(--color-negative)",
                  color: "var(--text-main)",
                  backgroundColor: "var(--bg-subtle)",
                }}
              >
                <Video className="w-4 h-4" />
                Nasıl Bağlanır?
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Yeni Sensör / Proje Ekleme Formu Modal */}
      {showBuilder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="builder-title"
          onClick={() => setShowBuilder(false)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border-2 p-5 space-y-4 shadow-2xl"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border-card)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3
                id="builder-title"
                className="text-lg font-extrabold flex items-center gap-2"
              >
                <Cpu
                  className="w-5 h-5"
                  style={{ color: "var(--color-positive)" }}
                />
                Yeni Sensör veya Proje Ekle
              </h3>
              <button
                type="button"
                onClick={() => setShowBuilder(false)}
                className="p-2 rounded-xl border cursor-pointer"
                style={{ borderColor: "var(--border-card)" }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddModule} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Tür</label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ModuleCategory)
                    }
                    className="w-full rounded-xl border-2 px-3 py-2 text-sm"
                    style={{
                      borderColor: "var(--border-card)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  >
                    <option value="sensor">Sensör / Parça</option>
                    <option value="project">Birleşik Proje</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Zorluk
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) =>
                      setDifficulty(e.target.value as "Kolay" | "Orta")
                    }
                    className="w-full rounded-xl border-2 px-3 py-2 text-sm"
                    style={{
                      borderColor: "var(--border-card)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  >
                    <option value="Kolay">Kolay</option>
                    <option value="Orta">Orta</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Başlık *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Örn: DHT11 Sıcaklık Sensörü"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border-2 px-3 py-2 text-sm"
                    style={{
                      borderColor: "var(--border-card)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    8–12 Yaş Metaforu
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Dijital Termometre"
                    value={metaphor}
                    onChange={(e) => setMetaphor(e.target.value)}
                    className="w-full rounded-xl border-2 px-3 py-2 text-sm"
                    style={{
                      borderColor: "var(--border-card)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  Kısa Ekran Açıklaması *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="Öğrencinin göreceği sade, kısa açıklama..."
                  value={screenText}
                  onChange={(e) => setScreenText(e.target.value)}
                  className="w-full rounded-xl border-2 px-3 py-2 text-sm"
                  style={{
                    borderColor: "var(--border-card)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  Seslendirme Metni (İsteğe Bağlı)
                </label>
                <textarea
                  rows={2}
                  placeholder="Boş bırakılırsa ekran açıklaması seslendirilir."
                  value={audioText}
                  onChange={(e) => setAudioText(e.target.value)}
                  className="w-full rounded-xl border-2 px-3 py-2 text-sm"
                  style={{
                    borderColor: "var(--border-card)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  Bağlantı Videosu URL (YouTube veya /videos/dosya.mp4)
                </label>
                <input
                  type="text"
                  placeholder="https://www.youtube.com/watch?v=... veya /videos/dht11.mp4"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="w-full rounded-xl border-2 px-3 py-2 text-sm"
                  style={{
                    borderColor: "var(--border-card)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold">
                  Pin Bağlantıları (Örnek: Kaynak → Hedef)
                </label>
                <input
                  type="text"
                  value={pinPositive}
                  onChange={(e) => setPinPositive(e.target.value)}
                  className="w-full rounded-xl border-2 px-3 py-1.5 text-xs font-mono"
                  style={{
                    borderColor: "var(--color-positive)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                />
                <input
                  type="text"
                  value={pinNegative}
                  onChange={(e) => setPinNegative(e.target.value)}
                  className="w-full rounded-xl border-2 px-3 py-1.5 text-xs font-mono"
                  style={{
                    borderColor: "var(--color-negative)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                />
                <input
                  type="text"
                  value={pinSignal}
                  onChange={(e) => setPinSignal(e.target.value)}
                  className="w-full rounded-xl border-2 px-3 py-1.5 text-xs font-mono"
                  style={{
                    borderColor: "var(--color-signal)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBuilder(false)}
                  className="px-4 py-2 rounded-xl text-sm font-bold border cursor-pointer"
                  style={{ borderColor: "var(--border-card)" }}
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-sm font-bold text-white cursor-pointer"
                  style={{ backgroundColor: "var(--color-positive)" }}
                >
                  Atölyeye Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modül Video Rehberi Modalı */}
      {videoTarget && (
        <VideoGuideModal
          isOpen={true}
          onClose={() => setVideoTarget(null)}
          title={`${videoTarget.title} — Nasıl Bağlanır?`}
          videoUrl={videoTarget.videoUrl}
          steps={videoTarget.connections.map((c, idx) => ({
            step: idx + 1,
            label: `${c.from} → ${c.to}`,
            detail: `${c.from} ucunu ${c.to} hattına dikkatlice bağla.`,
            pinFrom: c.from,
            pinTo: c.to,
            polarity: c.polarity,
          }))}
        />
      )}
    </section>
  );
}
