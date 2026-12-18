"use client";

import React, { useEffect, useState } from "react";
import { X, Play, ChevronRight, Video, Info } from "lucide-react";

export interface VideoStep {
  step: number;
  label: string;
  detail: string;
  pinFrom?: string;
  pinTo?: string;
  polarity?: "positive" | "negative" | "signal";
}

interface VideoGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  videoUrl?: string;
  steps?: VideoStep[];
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) return url;
      const v = parsed.searchParams.get("v");
      return v ? `https://www.youtube.com/embed/${v}?rel=0` : null;
    }
    return null;
  } catch {
    return null;
  }
}

export function VideoGuideModal({
  isOpen,
  onClose,
  title,
  videoUrl,
  steps = [],
}: VideoGuideModalProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlayingSteps, setIsPlayingSteps] = useState(false);

  useEffect(() => {
    if (!isPlayingSteps || steps.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentStepIdx((prev) => {
        if (prev + 1 >= steps.length) {
          setIsPlayingSteps(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [isPlayingSteps, steps.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedUrl = videoUrl?.trim() || "";
  const youtubeEmbed = trimmedUrl ? getYouTubeEmbedUrl(trimmedUrl) : null;

  const polarityColor = (p?: "positive" | "negative" | "signal") => {
    if (p === "positive") return "var(--color-positive)";
    if (p === "negative") return "var(--color-negative)";
    return "var(--color-signal)";
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border-2 shadow-2xl overflow-hidden"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border-card)",
          color: "var(--text-main)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Başlık */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{
            borderColor: "var(--border-card)",
            backgroundColor: "var(--bg-subtle)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <Video
              className="w-5 h-5"
              style={{ color: "var(--color-positive)" }}
            />
            <h2 id="video-modal-title" className="font-extrabold text-lg">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Videoyu kapat"
            className="p-2 rounded-xl border hover:opacity-80 cursor-pointer"
            style={{ borderColor: "var(--border-card)" }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* İçerik: Harici Video veya Yerleşik Adım Adım Bağlantı Oynatıcısı */}
        <div className="p-5 space-y-4">
          {youtubeEmbed ? (
            <div className="aspect-video w-full rounded-xl overflow-hidden border-2 border-slate-700 bg-black">
              <iframe
                src={youtubeEmbed}
                title={title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : trimmedUrl ? (
            <div className="aspect-video w-full rounded-xl overflow-hidden border-2 border-slate-700 bg-black">
              <video src={trimmedUrl} controls className="w-full h-full">
                Tarayıcınız video etiketini desteklemiyor.
              </video>
            </div>
          ) : (
            <>
              {/* Yerleşik Animasyonlu Bağlantı Rehberi */}
              {steps.length > 0 && (
                <div
                  className="rounded-xl border-2 p-5 space-y-4"
                  style={{
                    borderColor: polarityColor(steps[currentStepIdx]?.polarity),
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-extrabold text-white"
                      style={{
                        backgroundColor: polarityColor(
                          steps[currentStepIdx]?.polarity
                        ),
                      }}
                    >
                      Adım {currentStepIdx + 1} / {steps.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentStepIdx(0);
                        setIsPlayingSteps(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white cursor-pointer"
                      style={{ backgroundColor: "var(--color-negative)" }}
                    >
                      <Play className="w-3.5 h-3.5" />
                      {isPlayingSteps ? "Oynatılıyor..." : "Otomatik Oynat"}
                    </button>
                  </div>

                  {/* Görsel Pin Bağlantı Şeması */}
                  {steps[currentStepIdx]?.pinFrom &&
                    steps[currentStepIdx]?.pinTo && (
                      <div className="flex items-center justify-center gap-3 py-3">
                        <div
                          className="px-4 py-2.5 rounded-xl font-mono font-bold text-sm border-2"
                          style={{
                            borderColor: polarityColor(
                              steps[currentStepIdx]?.polarity
                            ),
                            backgroundColor: "var(--bg-card)",
                          }}
                        >
                          {steps[currentStepIdx].pinFrom}
                        </div>
                        <div className="flex items-center gap-1">
                          <span
                            className="h-1.5 w-10 rounded-full"
                            style={{
                              backgroundColor: polarityColor(
                                steps[currentStepIdx]?.polarity
                              ),
                            }}
                          />
                          <ChevronRight
                            className="w-5 h-5"
                            style={{
                              color: polarityColor(
                                steps[currentStepIdx]?.polarity
                              ),
                            }}
                          />
                        </div>
                        <div
                          className="px-4 py-2.5 rounded-xl font-mono font-bold text-sm border-2"
                          style={{
                            borderColor: polarityColor(
                              steps[currentStepIdx]?.polarity
                            ),
                            backgroundColor: "var(--bg-card)",
                          }}
                        >
                          {steps[currentStepIdx].pinTo}
                        </div>
                      </div>
                    )}

                  <div>
                    <h3 className="font-extrabold text-base">
                      {steps[currentStepIdx]?.label}
                    </h3>
                    <p className="text-sm mt-1 leading-relaxed">
                      {steps[currentStepIdx]?.detail}
                    </p>
                  </div>

                  {/* Adım Seçiciler */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-2">
                      {steps.map((s, idx) => (
                        <button
                          key={s.step}
                          type="button"
                          onClick={() => {
                            setIsPlayingSteps(false);
                            setCurrentStepIdx(idx);
                          }}
                          className="w-8 h-8 rounded-full font-bold text-xs cursor-pointer border-2 transition"
                          style={{
                            borderColor: polarityColor(s.polarity),
                            backgroundColor:
                              idx === currentStepIdx
                                ? polarityColor(s.polarity)
                                : "var(--bg-card)",
                            color:
                              idx === currentStepIdx
                                ? "#FFFFFF"
                                : "var(--text-main)",
                          }}
                        >
                          {s.step}
                        </button>
                      ))}
                    </div>

                    {currentStepIdx + 1 < steps.length && (
                      <button
                        type="button"
                        onClick={() => setCurrentStepIdx((p) => p + 1)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border"
                        style={{ borderColor: "var(--border-card)" }}
                      >
                        Sonraki Adım <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Öğretmen / Geliştirici Video Ekleme Notu */}
              <div
                className="flex items-start gap-2.5 p-3 rounded-xl text-xs border"
                style={{
                  borderColor: "var(--border-card)",
                  backgroundColor: "var(--bg-page)",
                }}
              >
                <Info className="w-4 h-4 shrink-0 mt-0.5 opacity-75" />
                <p className="opacity-85 leading-relaxed">
                  <strong>Gerçek Video Eklemek İçin:</strong> Kendi çektiğiniz
                  MP4 videosunu{" "}
                  <code className="font-mono px-1 rounded bg-black/10">
                    public/videos/
                  </code>{" "}
                  klasörüne koyup{" "}
                  <code className="font-mono px-1 rounded bg-black/10">
                    src/data/stations.ts
                  </code>{" "}
                  içindeki{" "}
                  <code className="font-mono px-1 rounded bg-black/10">
                    videoUrl
                  </code>{" "}
                  alanına yazabilir veya doğrudan bir YouTube bağlantısı
                  ekleyebilirsiniz.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
