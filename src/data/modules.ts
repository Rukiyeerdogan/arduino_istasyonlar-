export type ModuleCategory = "sensor" | "project";

export interface PinConnection {
  from: string;
  to: string;
  polarity: "positive" | "negative" | "signal";
}

export interface ExtensionModule {
  id: string;
  category: ModuleCategory;
  title: string;
  metaphor: string;
  difficulty: "Kolay" | "Orta";
  screenText: string;
  audioText: string;
  videoUrl?: string;
  connections: PinConnection[];
  isCustom?: boolean;
}

/**
 * 10 Adımlık Temel Eğitimden sonra açılan "Sensör & Proje Atölyesi" başlangıç modülleri.
 * Buraya yeni nesne ekleyerek kalıcı olarak yeni sensör ve projeler yayınlayabilirsiniz.
 */
export const STARTER_MODULES: ExtensionModule[] = [
  {
    id: "hc-sr04",
    category: "sensor",
    title: "HC-SR04 Mesafe Sensörü",
    metaphor: "Yarasa Gözü",
    difficulty: "Kolay",
    screenText:
      "Ses dalgaları gönderip geri dönüş süresini ölçerek önündeki engelin kaç cm uzakta olduğunu bulur.",
    audioText:
      "HC-SR04 mesafe sensörü, tıpkı bir yarasa gibi görünmez ses dalgaları gönderir. Ses bir engele çarpıp geri döndüğünde mesafeyi santimetre olarak hesaplar!",
    videoUrl: "",
    connections: [
      { from: "VCC (+)", to: "Arduino 5V (+)", polarity: "positive" },
      { from: "GND (−)", to: "Arduino GND (−)", polarity: "negative" },
      { from: "Trig", to: "Dijital Pin 9", polarity: "signal" },
      { from: "Echo", to: "Dijital Pin 10", polarity: "signal" },
    ],
  },
  {
    id: "servo-motor",
    category: "sensor",
    title: "SG90 Servo Motor",
    metaphor: "Robot Kolu",
    difficulty: "Kolay",
    screenText:
      "0 ile 180 derece arasında istediğimiz açıya dönen akıllı motordur. Kapı bariyeri ve robot kollarında kullanılır.",
    audioText:
      "Servo motor, verdiğimiz derece komutuna göre tam istediğimiz açıya dönen bir robot koludur. Otopark bariyerlerini açıp kapatmak için harikadır!",
    videoUrl: "",
    connections: [
      { from: "Kırmızı (+)", to: "Arduino 5V (+)", polarity: "positive" },
      { from: "Kahverengi (−)", to: "Arduino GND (−)", polarity: "negative" },
      { from: "Turuncu (Sinyal)", to: "Dijital Pin 6", polarity: "signal" },
    ],
  },
  {
    id: "gece-lambasi-projesi",
    category: "project",
    title: "Akıllı Gece Lambası",
    metaphor: "Otomatik Bekçi",
    difficulty: "Orta",
    screenText:
      "9. İstasyon (LDR) ve 6. İstasyon (LED) birleşir! Oda kararınca LED otomatik yanar, aydınlanınca söner.",
    audioText:
      "Şimdi öğrendiklerimizi birleştirelim! LDR ışık sensörü odanın karardığını fark ettiğinde Arduino'ya haber verir ve LED lambamız kendiliğinden yanar.",
    videoUrl: "",
    connections: [
      { from: "LDR (+)", to: "5V (+) ve A0", polarity: "positive" },
      { from: "LED (+) + 220Ω", to: "Dijital Pin 9", polarity: "signal" },
      { from: "Ortak GND (−)", to: "Breadboard (−)", polarity: "negative" },
    ],
  },
];
