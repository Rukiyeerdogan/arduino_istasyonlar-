"use client";

import React, { useState } from "react";
import { useAccessibility } from "@/context/AccessibilityContext";
import {
  Eye,
  Zap,
  AlertTriangle,
  ShieldCheck,
  Lightbulb,
  Volume2,
  Sun,
  Moon,
  RotateCw,
  CheckCircle2,
} from "lucide-react";

interface StationVisualProps {
  stationId: number;
}

export function StationVisual({ stationId }: StationVisualProps) {
  switch (stationId) {
    case 1:
      return <Station1ArduinoPins />;
    case 2:
      return <Station2JumperCables />;
    case 3:
      return <Station3BreadboardXray />;
    case 4:
      return <Station4PowerConnection />;
    case 5:
      return <Station5ResistorComparison />;
    case 6:
      return <Station6LedSwitch />;
    case 7:
      return <Station7Buzzer />;
    case 8:
      return <Station8PushButton />;
    case 9:
      return <Station9LdrSlider />;
    case 10:
      return <Station10Potentiometer />;
    default:
      return null;
  }
}

/* 1. Arduino Uno Pinleri */
function Station1ArduinoPins() {
  const { speak, playBeep, station1Stage, setStation1Stage } =
    useAccessibility();

  const pinInfo = {
    gnd: {
      label: "1. Aşama: GND (−) Dönüş Yolu",
      desc: "Devrede gezen elektriğin işini bitirdikten sonra Arduino'ya geri döndüğü dönüş yoludur.",
      color: "var(--color-negative)",
    },
    vcc: {
      label: "2. Aşama: VCC / 5V (+) Enerji Kaynağı",
      desc: "Projede yer alan LED, sensör veya motor gibi parçaların ihtiyaç duyduğu enerjinin başlangıç noktasıdır.",
      color: "var(--color-positive)",
    },
    digital: {
      label: "3. Aşama: Dijital Pinler (0–13)",
      desc: "Işık anahtarı gibi sadece açık (1) veya kapalı (0) komutlarını anlar ve gönderir.",
      color: "var(--color-signal)",
    },
    analog: {
      label: "4. Aşama: Analog Pinler (A0–A5)",
      desc: "Ses açma kısma düğmesi gibi 0'dan 1023'e kadar hassas değerler ölçer.",
      color: "var(--color-safe)",
    },
  };

  const handleSelect = (key: "gnd" | "vcc" | "digital" | "analog") => {
    setStation1Stage(key);
    playBeep(key === "vcc" ? 780 : key === "gnd" ? 520 : 660, 100);
    speak(`${pinInfo[key].label}. ${pinInfo[key].desc}`);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <svg
        viewBox="0 0 380 230"
        className="w-full max-w-[420px] h-auto select-none"
        role="img"
        aria-label="Arduino Uno kartı ve tıklanabilir pin grupları"
      >
        {/* Kart Gövdesi */}
        <rect
          x="35"
          y="25"
          width="310"
          height="180"
          rx="16"
          fill="#025E8A"
          stroke="#1E293B"
          strokeWidth="3.5"
        />
        {/* USB Portu */}
        <rect
          x="15"
          y="65"
          width="36"
          height="52"
          rx="4"
          fill="#CBD5E1"
          stroke="#1E293B"
          strokeWidth="3"
        />
        {/* Güç Girişi */}
        <rect
          x="15"
          y="140"
          width="36"
          height="34"
          rx="4"
          fill="#334155"
          stroke="#1E293B"
          strokeWidth="3"
        />
        {/* Arduino Uno Çipi */}
        <rect
          x="145"
          y="92"
          width="120"
          height="42"
          rx="6"
          fill="#1E293B"
          stroke="#94A3B8"
          strokeWidth="2"
        />
        <text
          x="205"
          y="117"
          textAnchor="middle"
          fill="#FAF6F0"
          fontSize="12"
          fontWeight="700"
        >
          ARDUINO UNO
        </text>

        {/* Dijital Pinler (Üst) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Dijital Pinler 0 ile 13 arası"
          onClick={() => handleSelect("digital")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSelect("digital");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x="110"
            y="34"
            width="210"
            height="34"
            rx="8"
            fill={station1Stage === "digital" ? "#D99B26" : "#1E293B"}
            stroke="#FAF6F0"
            strokeWidth="2.5"
          />
          <text
            x="215"
            y="55"
            textAnchor="middle"
            fill="#FAF6F0"
            fontSize="13"
            fontWeight="700"
          >
            DİJİTAL (0–13) • Aç/Kapa
          </text>
        </g>

        {/* VCC / 5V (+) Pini */}
        <g
          role="button"
          tabIndex={0}
          aria-label="VCC 5V Artı Enerji Pini"
          onClick={() => handleSelect("vcc")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSelect("vcc");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x="76"
            y="162"
            width="72"
            height="34"
            rx="8"
            fill={station1Stage === "vcc" ? "#E05A2B" : "#1E293B"}
            stroke="#E05A2B"
            strokeWidth="3"
          />
          <text
            x="112"
            y="184"
            textAnchor="middle"
            fill="#FAF6F0"
            fontSize="12"
            fontWeight="700"
          >
            VCC / 5V+
          </text>
        </g>

        {/* GND (-) Pini */}
        <g
          role="button"
          tabIndex={0}
          aria-label="GND Eksi Toprak Pini"
          onClick={() => handleSelect("gnd")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSelect("gnd");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x="154"
            y="162"
            width="68"
            height="34"
            rx="8"
            fill={station1Stage === "gnd" ? "#0EA5E9" : "#1E293B"}
            stroke="#FAF6F0"
            strokeWidth="2.5"
          />
          <text
            x="188"
            y="184"
            textAnchor="middle"
            fill="#FAF6F0"
            fontSize="12"
            fontWeight="700"
          >
            GND (−)
          </text>
        </g>

        {/* Analog Pinler */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Analog Pinler A0 ile A5 arası"
          onClick={() => handleSelect("analog")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleSelect("analog");
            }
          }}
          className="cursor-pointer"
        >
          <rect
            x="228"
            y="162"
            width="102"
            height="34"
            rx="8"
            fill={station1Stage === "analog" ? "#0F766E" : "#1E293B"}
            stroke="#2DD4BF"
            strokeWidth="2.5"
          />
          <text
            x="279"
            y="184"
            textAnchor="middle"
            fill="#FAF6F0"
            fontSize="12"
            fontWeight="700"
          >
            ANALOG A0–A5
          </text>
        </g>
      </svg>

      {/* Seçilen Pin Kısa Göstergesi */}
      <div
        className="w-full rounded-xl border-2 px-3.5 py-2.5 text-center transition-all"
        style={{
          borderColor: pinInfo[station1Stage].color,
          backgroundColor: "var(--bg-subtle)",
        }}
        aria-live="polite"
      >
        <p
          className="font-bold text-xs sm:text-sm"
          style={{ color: pinInfo[station1Stage].color }}
        >
          Seçili Pin: {pinInfo[station1Stage].label}
        </p>
      </div>
    </div>
  );
}

/* 2. Jumper Kablo Türleri + Eşleştirme Mini Oyunu */
function Station2JumperCables() {
  const { playBeep, speak } = useAccessibility();
  const [selectedCable, setSelectedCable] = useState<
    "ee" | "ed" | "dd" | null
  >("ee");
  const [matched, setMatched] = useState<Record<string, boolean>>({});
  const [quizTarget, setQuizTarget] = useState<"ee" | "ed" | "dd">("ee");

  const cables = [
    {
      id: "ee" as const,
      name: "Erkek-Erkek (E-E)",
      tip: "İki ucu sivri iğneli",
      color: "#E05A2B",
    },
    {
      id: "ed" as const,
      name: "Erkek-Dişi (E-D)",
      tip: "Bir ucu iğneli, biri delikli",
      color: "#D99B26",
    },
    {
      id: "dd" as const,
      name: "Dişi-Dişi (D-D)",
      tip: "İki ucu da delikli",
      color: "#025E8A",
    },
  ];

  const handleMatch = (guess: "ee" | "ed" | "dd") => {
    setSelectedCable(guess);
    if (guess === quizTarget) {
      playBeep(920, 140);
      const updated = { ...matched, [guess]: true };
      setMatched(updated);
      const next = (["ee", "ed", "dd"] as const).find((k) => !updated[k]);
      if (next) {
        setQuizTarget(next);
        speak("Harika! Doğru kabloyu buldun.");
      } else {
        speak("Tebrikler! Tüm kabloları doğru eşleştirdin!");
      }
    } else {
      playBeep(300, 180);
      speak("Tekrar dene! Kablo uçlarına dikkatli bak.");
    }
  };

  const allMatched = matched.ee && matched.ed && matched.dd;

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Kablo Çizimleri */}
      <svg
        viewBox="0 0 380 140"
        className="w-full max-w-[380px] mx-auto h-auto"
        role="img"
        aria-label="Erkek-Erkek, Erkek-Dişi ve Dişi-Dişi kablo uçları"
      >
        {/* E-E */}
        <g opacity={selectedCable === "ee" ? 1 : 0.6}>
          <line
            x1="45"
            y1="28"
            x2="65"
            y2="28"
            stroke="#94A3B8"
            strokeWidth="4"
          />
          <rect x="65" y="18" width="24" height="20" rx="3" fill="#1E293B" />
          <line
            x1="89"
            y1="28"
            x2="291"
            y2="28"
            stroke="#E05A2B"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <rect x="291" y="18" width="24" height="20" rx="3" fill="#1E293B" />
          <line
            x1="315"
            y1="28"
            x2="335"
            y2="28"
            stroke="#94A3B8"
            strokeWidth="4"
          />
          <text x="190" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
            E-E (İğne ↔ İğne)
          </text>
        </g>

        {/* E-D */}
        <g opacity={selectedCable === "ed" ? 1 : 0.6}>
          <line
            x1="45"
            y1="72"
            x2="65"
            y2="72"
            stroke="#94A3B8"
            strokeWidth="4"
          />
          <rect x="65" y="62" width="24" height="20" rx="3" fill="#1E293B" />
          <line
            x1="89"
            y1="72"
            x2="291"
            y2="72"
            stroke="#D99B26"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <rect x="291" y="62" width="26" height="20" rx="3" fill="#1E293B" />
          <circle cx="312" cy="72" r="4" fill="#FAF6F0" />
          <text x="190" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
            E-D (İğne ↔ Delik)
          </text>
        </g>

        {/* D-D */}
        <g opacity={selectedCable === "dd" ? 1 : 0.6}>
          <rect x="63" y="106" width="26" height="20" rx="3" fill="#1E293B" />
          <circle cx="68" cy="116" r="4" fill="#FAF6F0" />
          <line
            x1="89"
            y1="116"
            x2="291"
            y2="116"
            stroke="#025E8A"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <rect x="291" y="106" width="26" height="20" rx="3" fill="#1E293B" />
          <circle cx="312" cy="116" r="4" fill="#FAF6F0" />
          <text x="190" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
            D-D (Delik ↔ Delik)
          </text>
        </g>
      </svg>

      {/* Eşleştirme Mini Oyunu */}
      <div
        className="rounded-xl border-2 p-3"
        style={{
          borderColor: "var(--border-card)",
          backgroundColor: "var(--bg-subtle)",
        }}
      >
        <p className="text-sm font-bold text-center mb-2">
          {allMatched ? (
            <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4" /> Tüm kabloları doğru tanıdın!
            </span>
          ) : (
            <>
              Görev:{" "}
              <span style={{ color: "var(--color-positive)" }}>
                “{cables.find((c) => c.id === quizTarget)?.tip}”
              </span>{" "}
              kabloyu seç!
            </>
          )}
        </p>
        <div className="grid grid-cols-3 gap-2">
          {cables.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleMatch(c.id)}
              className="px-2 py-2 rounded-lg font-bold text-xs sm:text-sm border-2 transition cursor-pointer"
              style={{
                borderColor: matched[c.id] ? "var(--color-safe)" : c.color,
                backgroundColor: matched[c.id]
                  ? "var(--color-safe)"
                  : "var(--bg-card)",
                color: matched[c.id] ? "#FFFFFF" : "var(--text-main)",
              }}
            >
              {matched[c.id] ? "✓ " : ""}
              {c.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 3. Breadboard Nedir? (Röntgen Modu) */
function Station3BreadboardXray() {
  const { playBeep } = useAccessibility();
  const [xray, setXray] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <svg
        viewBox="0 0 380 200"
        className="w-full max-w-[380px] h-auto"
        role="img"
        aria-label="Breadboard ve içindeki metal bağlantılar"
      >
        {/* Plastik Gövde */}
        <rect
          x="20"
          y="20"
          width="340"
          height="160"
          rx="12"
          fill={xray ? "rgba(255,255,255,0.28)" : "#F8FAFC"}
          stroke="#1E293B"
          strokeWidth="3.5"
        />

        {/* Üst (+) ve (−) Yatay Raylar */}
        <line
          x1="40"
          y1="38"
          x2="340"
          y2="38"
          stroke="#E05A2B"
          strokeWidth={xray ? "6" : "2.5"}
          opacity={xray ? 1 : 0.6}
        />
        <text x="28" y="42" fill="#E05A2B" fontSize="14" fontWeight="800">
          +
        </text>
        <line
          x1="40"
          y1="54"
          x2="340"
          y2="54"
          stroke="#025E8A"
          strokeWidth={xray ? "6" : "2.5"}
          opacity={xray ? 1 : 0.6}
        />
        <text x="28" y="58" fill="#025E8A" fontSize="14" fontWeight="800">
          −
        </text>

        {/* Orta Kanal */}
        <rect x="24" y="96" width="332" height="10" fill="#CBD5E1" rx="3" />

        {/* Dikey 5'li Gruplar (10 sütun örnek) */}
        {Array.from({ length: 10 }).map((_, col) => {
          const x = 56 + col * 30;
          return (
            <g key={col}>
              {xray && (
                <>
                  <rect
                    x={x - 5}
                    y="66"
                    width="10"
                    height="26"
                    rx="3"
                    fill="#D99B26"
                    opacity="0.85"
                  />
                  <rect
                    x={x - 5}
                    y="110"
                    width="10"
                    height="26"
                    rx="3"
                    fill="#D99B26"
                    opacity="0.85"
                  />
                </>
              )}
              {[0, 1, 2].map((row) => (
                <React.Fragment key={row}>
                  <circle cx={x} cy={70 + row * 9} r="2.6" fill="#1E293B" />
                  <circle cx={x} cy={114 + row * 9} r="2.6" fill="#1E293B" />
                </React.Fragment>
              ))}
            </g>
          );
        })}

        {/* Alt (+) ve (−) Yatay Raylar */}
        <line
          x1="40"
          y1="150"
          x2="340"
          y2="150"
          stroke="#E05A2B"
          strokeWidth={xray ? "6" : "2.5"}
          opacity={xray ? 1 : 0.6}
        />
        <text x="28" y="154" fill="#E05A2B" fontSize="14" fontWeight="800">
          +
        </text>
        <line
          x1="40"
          y1="166"
          x2="340"
          y2="166"
          stroke="#025E8A"
          strokeWidth={xray ? "6" : "2.5"}
          opacity={xray ? 1 : 0.6}
        />
        <text x="28" y="170" fill="#025E8A" fontSize="14" fontWeight="800">
          −
        </text>
      </svg>

      <button
        type="button"
        onClick={() => {
          setXray((prev) => !prev);
          playBeep(700, 100);
        }}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white shadow-sm transition cursor-pointer"
        style={{
          backgroundColor: xray
            ? "var(--color-signal)"
            : "var(--color-negative)",
        }}
      >
        <Eye className="w-5 h-5" />
        {xray ? "Röntgen Modunu Kapat" : "Röntgen Modunu Aç (Gizli Yolları Gör)"}
      </button>
    </div>
  );
}

/* 4. Arduino ve Breadboard Güç Bağlantısı */
function Station4PowerConnection() {
  const { playBeep } = useAccessibility();
  const [connected, setConnected] = useState(true);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <svg
        viewBox="0 0 380 200"
        className="w-full max-w-[380px] h-auto"
        role="img"
        aria-label="Arduino 5V ve GND pinlerinin breadboard artı ve eksi hatlarına bağlantısı"
      >
        {/* Mini Arduino */}
        <rect
          x="20"
          y="30"
          width="115"
          height="140"
          rx="10"
          fill="#025E8A"
          stroke="#1E293B"
          strokeWidth="3"
        />
        <text x="77" y="55" textAnchor="middle" fill="#FAF6F0" fontSize="12" fontWeight="700">
          ARDUINO
        </text>
        <rect x="78" y="75" width="48" height="24" rx="5" fill="#E05A2B" />
        <text x="102" y="91" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">
          5V (+)
        </text>
        <rect x="78" y="120" width="48" height="24" rx="5" fill="#1E293B" />
        <text x="102" y="136" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="700">
          GND (−)
        </text>

        {/* Mini Breadboard */}
        <rect
          x="215"
          y="30"
          width="145"
          height="140"
          rx="10"
          fill="#F8FAFC"
          stroke="#1E293B"
          strokeWidth="3"
        />
        <text x="287" y="52" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="700">
          BREADBOARD
        </text>
        <line x1="230" y1="87" x2="345" y2="87" stroke="#E05A2B" strokeWidth="4" />
        <text x="235" y="79" fill="#E05A2B" fontSize="13" fontWeight="800">
          + (Enerji)
        </text>
        <line x1="230" y1="132" x2="345" y2="132" stroke="#025E8A" strokeWidth="4" />
        <text x="235" y="124" fill="#025E8A" fontSize="13" fontWeight="800">
          − (Toprak)
        </text>

        {/* Kablolar */}
        {connected && (
          <>
            <path
              d="M 126 87 C 165 65, 185 65, 230 87"
              fill="none"
              stroke="#E05A2B"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 126 87 C 165 65, 185 65, 230 87"
              fill="none"
              stroke="#FAF6F0"
              strokeWidth="3"
              className="animate-flow"
            />
            <path
              d="M 126 132 C 165 155, 185 155, 230 132"
              fill="none"
              stroke="#025E8A"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 126 132 C 165 155, 185 155, 230 132"
              fill="none"
              stroke="#FAF6F0"
              strokeWidth="3"
              className="animate-flow"
            />
          </>
        )}
      </svg>

      <button
        type="button"
        onClick={() => {
          setConnected((prev) => !prev);
          playBeep(connected ? 420 : 820, 120);
        }}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white shadow-sm cursor-pointer"
        style={{
          backgroundColor: connected
            ? "var(--color-safe)"
            : "var(--color-positive)",
        }}
      >
        <Zap className="w-5 h-5" />
        {connected
          ? "Güç Kabloları Bağlı (Ayır)"
          : "Güç Kablolarını Bağla (5V & GND)"}
      </button>
    </div>
  );
}

/* 5. Direnç Nedir? (Dirençsiz vs Dirençli) */
function Station5ResistorComparison() {
  const { playBeep } = useAccessibility();
  const [hasResistor, setHasResistor] = useState(true);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <svg
        viewBox="0 0 380 180"
        className="w-full max-w-[380px] h-auto"
        role="img"
        aria-label={
          hasResistor
            ? "Dirençli güvenli devre: LED sağlıklı yanıyor"
            : "Dirençsiz aşırı akım uyarısı: LED zarar görüyor"
        }
      >
        {/* Enerji Hattı */}
        <line
          x1="30"
          y1="95"
          x2="135"
          y2="95"
          stroke="#E05A2B"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <text x="35" y="80" fill="#E05A2B" fontSize="13" fontWeight="800">
          5V (+)
        </text>

        {/* Direnç */}
        {hasResistor ? (
          <g>
            <line x1="135" y1="95" x2="215" y2="95" stroke="#64748B" strokeWidth="4" />
            <rect
              x="148"
              y="81"
              width="54"
              height="28"
              rx="8"
              fill="#FDE68A"
              stroke="#1E293B"
              strokeWidth="3"
            />
            <rect x="160" y="82" width="6" height="26" fill="#E05A2B" />
            <rect x="172" y="82" width="6" height="26" fill="#025E8A" />
            <rect x="184" y="82" width="6" height="26" fill="#D99B26" />
            <text x="175" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
              DİRENÇ (Fren)
            </text>
          </g>
        ) : (
          <g>
            <line
              x1="135"
              y1="95"
              x2="215"
              y2="95"
              stroke="#E05A2B"
              strokeWidth="8"
              className="animate-flow"
            />
            <text x="175" y="128" textAnchor="middle" fontSize="12" fontWeight="800" fill="#E05A2B">
              FREN YOK! AŞIRI AKIM!
            </text>
          </g>
        )}

        {/* LED */}
        <line x1="215" y1="95" x2="260" y2="95" stroke="#1E293B" strokeWidth="4" />
        <circle
          cx="285"
          cy="95"
          r="28"
          fill={hasResistor ? "#FDE047" : "#EF4444"}
          stroke="#1E293B"
          strokeWidth="3.5"
        />
        <text x="285" y="100" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1E293B">
          {hasResistor ? "LED ✓" : "YANDI!"}
        </text>
      </svg>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setHasResistor(false);
            playBeep(240, 220);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold border-2 cursor-pointer transition"
          style={{
            borderColor: "var(--color-positive)",
            backgroundColor: !hasResistor
              ? "var(--color-positive)"
              : "var(--bg-card)",
            color: !hasResistor ? "#FFF" : "var(--text-main)",
          }}
        >
          <AlertTriangle className="w-4 h-4" />
          Dirençsiz Dene
        </button>

        <button
          type="button"
          onClick={() => {
            setHasResistor(true);
            playBeep(740, 120);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold border-2 cursor-pointer transition"
          style={{
            borderColor: "var(--color-safe)",
            backgroundColor: hasResistor
              ? "var(--color-safe)"
              : "var(--bg-card)",
            color: hasResistor ? "#FFF" : "var(--text-main)",
          }}
        >
          <ShieldCheck className="w-4 h-4" />
          Dirençli (Güvenli)
        </button>
      </div>
    </div>
  );
}

/* 6. LED (Işık) */
function Station6LedSwitch() {
  const { playBeep } = useAccessibility();
  const [ledOn, setLedOn] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <svg
        viewBox="0 0 340 200"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Uzun bacak artı ve kısa bacak eksi olan LED çizimi"
      >
        {/* Işık Halesi */}
        {ledOn && (
          <circle
            cx="170"
            cy="72"
            r="56"
            fill="#FACC15"
            opacity="0.35"
            className="decorative-pulse"
          />
        )}
        {/* LED Kubbesi */}
        <path
          d="M 135 100 L 135 65 A 35 35 0 0 1 205 65 L 205 100 Z"
          fill={ledOn ? "#FACC15" : "#E2E8F0"}
          stroke="#1E293B"
          strokeWidth="3.5"
        />
        <rect
          x="128"
          y="96"
          width="84"
          height="14"
          rx="4"
          fill={ledOn ? "#EAB308" : "#CBD5E1"}
          stroke="#1E293B"
          strokeWidth="3"
        />
        {/* Uzun Bacak (+) */}
        <line
          x1="152"
          y1="110"
          x2="152"
          y2="175"
          stroke="#E05A2B"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <text x="115" y="168" fill="#E05A2B" fontSize="13" fontWeight="800">
          Uzun (+)
        </text>

        {/* Kısa Bacak (−) */}
        <line
          x1="188"
          y1="110"
          x2="188"
          y2="152"
          stroke="#025E8A"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <text x="200" y="152" fill="#025E8A" fontSize="13" fontWeight="800">
          Kısa (−)
        </text>
      </svg>

      <button
        type="button"
        onClick={() => {
          setLedOn((prev) => !prev);
          playBeep(ledOn ? 480 : 860, 110);
        }}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white shadow-sm cursor-pointer"
        style={{
          backgroundColor: ledOn
            ? "var(--color-signal)"
            : "var(--color-positive)",
        }}
      >
        <Lightbulb className="w-5 h-5" />
        {ledOn ? "LED Yanıyor! (Kapat)" : "Sanal Işığı Yak"}
      </button>
    </div>
  );
}

/* 7. Buzzer (Ses) */
function Station7Buzzer() {
  const { playBeep, sensoryMode } = useAccessibility();
  const [ringing, setRinging] = useState(false);

  const handleBuzz = () => {
    setRinging(true);
    playBeep(880, 260);
    setTimeout(() => setRinging(false), 550);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <svg
        viewBox="0 0 340 190"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="Buzzer elektronik düdük ve ses dalgaları"
      >
        {/* Buzzer Gövdesi */}
        <circle
          cx="170"
          cy="95"
          r="52"
          fill="#1E293B"
          stroke="#475569"
          strokeWidth="4"
        />
        <circle cx="170" cy="95" r="14" fill="#0F172A" stroke="#94A3B8" strokeWidth="2.5" />
        <text x="142" y="75" fill="#E05A2B" fontSize="18" fontWeight="900">
          +
        </text>
        <text x="190" y="75" fill="#38BDF8" fontSize="18" fontWeight="900">
          −
        </text>

        {/* Ses Dalgaları (Sessiz modda da net görünür) */}
        {ringing && (
          <>
            <path
              d="M 235 65 A 45 45 0 0 1 235 125"
              fill="none"
              stroke="#D99B26"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M 255 48 A 65 65 0 0 1 255 142"
              fill="none"
              stroke="#E05A2B"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M 105 65 A 45 45 0 0 0 105 125"
              fill="none"
              stroke="#D99B26"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text
              x="170"
              y="26"
              textAnchor="middle"
              fill="#E05A2B"
              fontSize="16"
              fontWeight="800"
            >
              BİİİP! ♫
            </text>
          </>
        )}
      </svg>

      <button
        type="button"
        onClick={handleBuzz}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white shadow-sm cursor-pointer"
        style={{ backgroundColor: "var(--color-positive)" }}
      >
        <Volume2 className="w-5 h-5" />
        {sensoryMode === "silent"
          ? "Ses Dalgasını Göster (Sessiz Mod)"
          : "Düdüğü Çal (Bip!)"}
      </button>
    </div>
  );
}

/* 8. Buton (Düğme) */
function Station8PushButton() {
  const { playBeep } = useAccessibility();
  const [pressed, setPressed] = useState(false);

  const togglePress = () => {
    const next = !pressed;
    setPressed(next);
    playBeep(next ? 780 : 420, 90);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <svg
        viewBox="0 0 340 185"
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label="4 bacaklı buton orta kanal üzerinde köprü gibi duruyor"
      >
        {/* Orta Kanal Çizgisi */}
        <rect x="30" y="84" width="280" height="16" rx="4" fill="#CBD5E1" />
        <text x="170" y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
          Pin Değeri: {pressed ? "1 (Elektrik Geçiyor!)" : "0 (Bekliyor)"}
        </text>

        {/* Bacaklar */}
        <line x1="135" y1="45" x2="135" y2="140" stroke="#64748B" strokeWidth="6" />
        <line x1="205" y1="45" x2="205" y2="140" stroke="#64748B" strokeWidth="6" />

        {/* Buton Gövdesi */}
        <rect
          x="120"
          y="52"
          width="100"
          height="80"
          rx="12"
          fill="#E2E8F0"
          stroke="#1E293B"
          strokeWidth="3.5"
        />
        {/* Basılan Düğme */}
        <circle
          cx="170"
          cy="92"
          r={pressed ? 23 : 26}
          fill={pressed ? "#0F766E" : "#E05A2B"}
          stroke="#1E293B"
          strokeWidth="3.5"
        />
      </svg>

      <button
        type="button"
        onClick={togglePress}
        className="px-6 py-3 rounded-xl font-bold text-white shadow-sm cursor-pointer transition"
        style={{
          backgroundColor: pressed
            ? "var(--color-safe)"
            : "var(--color-positive)",
        }}
      >
        {pressed ? "Buton BASILI (Değer: 1) — Bırak" : "Kapı Ziline Bas (Değer: 0)"}
      </button>
    </div>
  );
}

/* 9. LDR (Işık Sensörü) */
function Station9LdrSlider() {
  const [lightLevel, setLightLevel] = useState(65);
  const analogValue = Math.round((lightLevel / 100) * 1023);

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div
        className="w-full max-w-[340px] rounded-2xl border-2 p-5 flex flex-col items-center gap-3 transition-colors"
        style={{
          borderColor: "var(--border-card)",
          backgroundColor:
            lightLevel > 50 ? "rgba(250, 204, 21, 0.18)" : "rgba(2, 94, 138, 0.2)",
        }}
      >
        <div className="flex items-center gap-3">
          {lightLevel > 50 ? (
            <Sun className="w-12 h-12 text-amber-500" />
          ) : (
            <Moon className="w-12 h-12 text-sky-600" />
          )}
          <div className="text-left">
            <p className="text-xs font-bold uppercase tracking-wide opacity-75">
              Analog A0 Okuması
            </p>
            <p className="text-2xl font-extrabold font-mono">{analogValue}</p>
          </div>
        </div>

        <p className="text-sm font-semibold">
          Ortam: {lightLevel > 65 ? "Çok Aydınlık" : lightLevel > 30 ? "Yarı Aydınlık" : "Karanlık"}
        </p>
      </div>

      <div className="w-full max-w-[320px]">
        <label
          htmlFor="ldr-slider"
          className="flex justify-between text-xs font-bold mb-1.5"
        >
          <span>🌙 Karanlık (0)</span>
          <span>☀️ Aydınlık (1023)</span>
        </label>
        <input
          id="ldr-slider"
          type="range"
          min={0}
          max={100}
          value={lightLevel}
          onChange={(e) => setLightLevel(Number(e.target.value))}
          className="w-full accent-[#E05A2B] h-3 cursor-pointer"
        />
      </div>
    </div>
  );
}

/* 10. Potansiyometre (Ayar Topuzu) */
function Station10Potentiometer() {
  const [angle, setAngle] = useState(512);
  const rotationDeg = (angle / 1023) * 270 - 135;

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <svg
        viewBox="0 0 240 165"
        className="w-full max-w-[240px] h-auto"
        role="img"
        aria-label={`Potansiyometre değeri ${angle}`}
      >
        {/* Bacaklar */}
        <line x1="85" y1="115" x2="85" y2="152" stroke="#E05A2B" strokeWidth="6" />
        <text x="65" y="152" fill="#E05A2B" fontSize="12" fontWeight="800">
          5V
        </text>
        <line x1="120" y1="115" x2="120" y2="152" stroke="#D99B26" strokeWidth="6" />
        <text x="112" y="164" fill="#D99B26" fontSize="12" fontWeight="800">
          A0
        </text>
        <line x1="155" y1="115" x2="155" y2="152" stroke="#025E8A" strokeWidth="6" />
        <text x="163" y="152" fill="#025E8A" fontSize="12" fontWeight="800">
          GND
        </text>

        {/* Topuz Dış Çember */}
        <circle
          cx="120"
          cy="70"
          r="50"
          fill="#E2E8F0"
          stroke="#1E293B"
          strokeWidth="4"
        />
        {/* Dönen Gösterge */}
        <g transform={`rotate(${rotationDeg} 120 70)`}>
          <circle cx="120" cy="70" r="34" fill="#1E293B" />
          <line
            x1="120"
            y1="70"
            x2="120"
            y2="40"
            stroke="#E05A2B"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <div className="w-full max-w-[320px] flex flex-col items-center gap-2">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono font-bold text-lg"
          style={{ backgroundColor: "var(--bg-subtle)" }}
        >
          <RotateCw className="w-4 h-4" />
          A0 Değeri: {angle} / 1023
        </div>
        <input
          aria-label="Potansiyometre ayar topuzu"
          type="range"
          min={0}
          max={1023}
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
          className="w-full accent-[#025E8A] h-3 cursor-pointer"
        />
      </div>
    </div>
  );
}
