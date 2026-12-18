import type { Station1Stage } from "@/context/AccessibilityContext";

export interface StationStageItem {
  id: Station1Stage;
  stepNumber: number;
  label: string;
  text: string;
  color: string;
}

export interface StationBulletItem {
  label: string;
  text: string;
  polarity?: "positive" | "negative" | "signal";
}

export interface StationData {
  id: number;
  title: string;
  metaphor: string;
  screenText: string;
  audioText: string;
  interactionHint: string;
  stages?: StationStageItem[];
  bulletPoints?: StationBulletItem[];
  videoUrl?: string;
  videoTitle: string;
  videoSteps: {
    step: number;
    label: string;
    detail: string;
    pinFrom?: string;
    pinTo?: string;
    polarity?: "positive" | "negative" | "signal";
  }[];
}

export const STATIONS: StationData[] = [
  {
    id: 1,
    title: "Arduino Uno Pinleri",
    metaphor: "Projenin Beyni",
    screenText:
      "GND pini, devrede gezen elektriğin işini bitirdikten sonra güvenli bir şekilde eve, yani Arduino’ya geri döndüğü dönüş yoludur. Eğer elektrik bu yoldan geri dönemezse devre tamamlanmaz ve sensörlerimiz çalışmaz.",
    audioText:
      "1. Aşama GND: GND pini, devrede gezen elektriğin işini bitirdikten sonra güvenli bir şekilde eve, yani Arduino’ya geri döndüğü dönüş yoludur. Eğer elektrik bu yoldan geri dönemezse devre tamamlanmaz ve sensörlerimiz çalışmaz.",
    interactionHint:
      "Kart üzerindeki GND (−), VCC (5V), Dijital veya Analog pinlere tıklayarak 4 aşamayı incele!",
    stages: [
      {
        id: "gnd",
        stepNumber: 1,
        label: "1. Aşama: GND (−)",
        text: "GND pini, devrede gezen elektriğin işini bitirdikten sonra güvenli bir şekilde eve, yani Arduino’ya geri döndüğü dönüş yoludur. Eğer elektrik bu yoldan geri dönemezse devre tamamlanmaz ve sensörlerimiz çalışmaz.",
        color: "var(--color-negative)",
      },
      {
        id: "vcc",
        stepNumber: 2,
        label: "2. Aşama: VCC / 5V (+)",
        text: 'VCC pini, projedeki LED, sensör veya motor gibi tüm parçaların çalışması için ihtiyaç duyduğu elektriğin başladığı enerji kaynağıdır. Tıpkı evimizdeki priz gibi, Arduino’nun diğer parçalara "işte enerji, çalışmaya başlayabilirsiniz!" dediği noktadır.',
        color: "var(--color-positive)",
      },
      {
        id: "digital",
        stepNumber: 3,
        label: "3. Aşama: Dijital Pin (0–13)",
        text: 'Dijital pinler (0-13), tıpkı odandaki ışık anahtarı gibi sadece açık (1) ya da kapalı (0) komutlarını anlayabilen ve gönderebilen akıllı kapılardır. Onları kullanarak LED\'leri yakıp söndürebilir, buzzer\'a "bip" sesi çıkarttırabilir ya da bir butona basılıp basılmadığını öğrenebilirsin.',
        color: "var(--color-signal)",
      },
      {
        id: "analog",
        stepNumber: 4,
        label: "4. Aşama: Analog Pin (A0–A5)",
        text: 'Analog pinler (A0-A5), tıpkı evdeki ses açma kısma düğmesi gibi sadece "açık/kapalı" değil, ne kadar çok ya da ne kadar az olduğunu ölçebilen hassas duyargaçlardır. Onları kullanarak odanın ne kadar aydınlık olduğunu (LDR ile) ya da bir topuzu ne kadar çevirdiğini (potansiyometre ile) 0\'dan 1023\'e kadar sayılarla öğrenebilirsin.',
        color: "var(--color-safe)",
      },
    ],
    videoUrl: "",
    videoTitle: "Arduino Uno Pinlerini Tanıyalım",
    videoSteps: [
      {
        step: 1,
        label: "GND (−) Dönüş Yolu",
        detail:
          "Elektriğin işini bitirdikten sonra Arduino'ya geri döndüğü güvenli dönüş yoludur.",
        pinFrom: "Breadboard (−)",
        pinTo: "Arduino GND",
        polarity: "negative",
      },
      {
        step: 2,
        label: "VCC / 5V (+) Enerji Kaynağı",
        detail:
          "Parçalara çalışması için +5 Volt enerji gönderen başlangıç noktasıdır.",
        pinFrom: "Arduino 5V",
        pinTo: "Breadboard (+)",
        polarity: "positive",
      },
      {
        step: 3,
        label: "Dijital (0–13) ve Analog (A0–A5)",
        detail:
          "Dijital pinler aç/kapa (1/0) yapar, Analog pinler ise 0–1023 arası hassas ölçüm yapar.",
        pinFrom: "D0–D13 / A0–A5",
        pinTo: "Bileşenler",
        polarity: "signal",
      },
    ],
  },
  {
    id: 2,
    title: "Jumper Kablo Türleri",
    metaphor: "Enerji Yolları",
    screenText: "Jumper kabloları uçlarına göre 3 gruba ayırırız:",
    bulletPoints: [
      {
        label: "Erkek-Erkek (E-E):",
        text: "İki ucu da sivri iğnelidir. Arduino delikleri ile breadboard deliklerini birbirine bağlar.",
        polarity: "positive",
      },
      {
        label: "Erkek-Dişi (E-D):",
        text: "Bir ucu iğneli, diğer ucu deliklidir. İğne uçlu sensörleri Arduino'ya veya breadboard'a bağlar.",
        polarity: "signal",
      },
      {
        label: "Dişi-Dişi (D-D):",
        text: "İki ucu da deliklidir. İki adet iğne uçlu modülü doğrudan birbirine bağlamak için kullanılır.",
        polarity: "negative",
      },
    ],
    audioText:
      "Jumper kabloları uçlarına göre üç gruba ayırırız. Erkek-Erkek kablonun iki ucu da sivri iğnelidir. Erkek-Dişi kablonun bir ucu iğneli, diğer ucu deliklidir. Dişi-Dişi kablonun ise iki ucu da deliklidir.",
    interactionHint:
      "Kablo uçlarını incele ve doğru yuvaya eşleştirme mini oyununu oyna!",
    videoUrl: "",
    videoTitle: "Jumper Kablolar Nasıl Takılır?",
    videoSteps: [
      {
        step: 1,
        label: "Erkek-Erkek (E-E) Kablo",
        detail:
          "İki ucu da iğnelidir. Arduino delikleri ile Breadboard deliklerini birbirine bağlar.",
        pinFrom: "Arduino Deliği",
        pinTo: "Breadboard Deliği",
        polarity: "positive",
      },
      {
        step: 2,
        label: "Erkek-Dişi (E-D) Kablo",
        detail:
          "Delikli ucu iğneli sensörlere, iğneli ucu Arduino'ya takılır.",
        pinFrom: "Sensör Pini",
        pinTo: "Arduino / Breadboard",
        polarity: "signal",
      },
      {
        step: 3,
        label: "Dişi-Dişi (D-D) Kablo",
        detail:
          "İki ucu da deliklidir. İki adet iğne uçlu modülü doğrudan birbirine bağlar.",
        pinFrom: "Modül 1 Pini",
        pinTo: "Modül 2 Pini",
        polarity: "negative",
      },
    ],
  },
  {
    id: 3,
    title: "Breadboard Nedir?",
    metaphor: "Deneme Tahtası",
    screenText:
      'Breadboard, elektronik parçaları birbirine yapıştırmaya ya da lehimlemeye gerek kalmadan kolayca takıp çıkarabileceğimiz, delikli bir "deneme tahtası"dır. Altındaki gizli metal yollar sayesinde LED, direnç ve kabloları birbirine güvenle bağlayıp farklı devreler kurmamızı sağlar.',
    audioText:
      'Breadboard, elektronik parçaları birbirine yapıştırmaya ya da lehimlemeye gerek kalmadan kolayca takıp çıkarabileceğimiz, delikli bir deneme tahtasıdır. Altındaki gizli metal yollar sayesinde LED, direnç ve kabloları birbirine güvenle bağlayıp farklı devreler kurmamızı sağlar.',
    interactionHint:
      "Röntgen Modu düğmesine basarak plastiğin altındaki gizli metal yolları gör!",
    videoUrl: "",
    videoTitle: "Breadboard İçindeki Gizli Bağlantılar",
    videoSteps: [
      {
        step: 1,
        label: "Kenar Enerji Hatları (+ / −)",
        detail:
          "En üst ve en alttaki turuncu (+) ve mavi (−) sıralar soldan sağa yatay olarak bağlıdır.",
        pinFrom: "Sol (+) / (−)",
        pinTo: "Sağ (+) / (−)",
        polarity: "positive",
      },
      {
        step: 2,
        label: "Orta 5'li Dikey Gruplar",
        detail:
          "Ortadaki delikler kendi sütununda yukarıdan aşağıya doğru birbirine bağlıdır.",
        pinFrom: "Üst Delik",
        pinTo: "Aynı Sütun",
        polarity: "signal",
      },
      {
        step: 3,
        label: "Orta Ayırıcı Kanal",
        detail:
          "Tam ortadaki boşluk üstteki grubu alttaki gruptan ayırır; kısa devreyi önler.",
        pinFrom: "Üst Bölge",
        pinTo: "Alt Bölge (Ayrı)",
        polarity: "negative",
      },
    ],
  },
  {
    id: 4,
    title: "Arduino ve Breadboard Bağlantısı",
    metaphor: "Ana Güç Hattı",
    screenText: "Breadboard'a enerji vermek için iki temel kablo bağlarız:",
    bulletPoints: [
      {
        label: "5V → (+) Hattına Gider:",
        text: "Arduino'nun 5V pininden çıkan kablo, breadboard'un artı (+) enerji sırasına takılır ve devrelere güç taşır.",
        polarity: "positive",
      },
      {
        label: "GND → (−) Hattına Gider:",
        text: "Arduino'nun GND pininden çıkan kablo, breadboard'un eksi (−) toprak sırasına takılır ve elektriğin dönüş yolunu tamamlar.",
        polarity: "negative",
      },
    ],
    audioText:
      "Breadboard'a enerji vermek için iki temel kablo bağlarız. Birinci adımda 5V pininden çıkan kabloyu breadboard'un artı hattına takarız. İkinci adımda GND pininden çıkan kabloyu breadboard'un eksi hattına bağlarız.",
    interactionHint:
      "Güç Kablolarını Bağla düğmesine bas ve elektrik akışını izle!",
    videoUrl: "",
    videoTitle: "Breadboard'a 5V ve GND Bağlantısı",
    videoSteps: [
      {
        step: 1,
        label: "Turuncu Kablo: 5V → (+)",
        detail:
          "Erkek-Erkek kabloyu Arduino'nun 5V pinine, diğer ucunu breadboard'un (+) sırasına tak.",
        pinFrom: "Arduino 5V",
        pinTo: "Breadboard (+)",
        polarity: "positive",
      },
      {
        step: 2,
        label: "Mavi Kablo: GND → (−)",
        detail:
          "İkinci kabloyu Arduino'nun GND pinine, diğer ucunu breadboard'un (−) sırasına tak.",
        pinFrom: "Arduino GND",
        pinTo: "Breadboard (−)",
        polarity: "negative",
      },
    ],
  },
  {
    id: 5,
    title: "Direnç Nedir?",
    metaphor: "Trafik Polisi",
    screenText:
      'Direnç, devrede bazen çok hızlı koşan elektriğin hızını yavaşlatan bir "trafik polisi" gibidir. Onu kullandığımızda LED gibi hassas parçalarımıza fazla elektrik gitmez ve böylece yanıp bozulmadan güvenle çalışırlar.',
    audioText:
      'Direnç, devrede bazen çok hızlı koşan elektriğin hızını yavaşlatan bir trafik polisi gibidir. Onu kullandığımızda LED gibi hassas parçalarımıza fazla elektrik gitmez ve böylece yanıp bozulmadan güvenle çalışırlar.',
    interactionHint:
      "Dirençsiz ve Dirençli düğmelerini karşılaştırarak farkı gör!",
    videoUrl: "",
    videoTitle: "Direnç Devreye Nasıl Takılır?",
    videoSteps: [
      {
        step: 1,
        label: "Yönü Yoktur!",
        detail:
          "Direncin artısı ya da eksisi yoktur; iki yönlü de breadboard'a takılabilir.",
        pinFrom: "Sütun A",
        pinTo: "Sütun B",
        polarity: "signal",
      },
      {
        step: 2,
        label: "LED'in Önüne Seri Bağla",
        detail:
          "Bir bacağını Arduino pininden gelen kabloyla aynı sütuna, diğer bacağını LED'in uzun (+) bacağına bağla.",
        pinFrom: "Dijital Pin",
        pinTo: "LED Uzun Bacak (+)",
        polarity: "positive",
      },
    ],
  },
  {
    id: 6,
    title: "LED (Işık)",
    metaphor: "Minik Lamba",
    screenText:
      "LED: Elektrik geldiğinde parlayan ve projemize renk katan minik bir lambadır. Uzun bacağını (artı) bir dirençle dijital pine, kısa bacağını (eksi) ise GND hattına bağladığımızda onu kodlarla istediğimiz gibi yakıp söndürebiliriz.",
    audioText:
      "LED, elektrik geldiğinde parlayan ve projemize renk katan minik bir lambadır. Uzun bacağını, yani artıyı bir dirençle dijital pine, kısa bacağını, yani eksiyi ise GND hattına bağladığımızda onu kodlarla istediğimiz gibi yakıp söndürebiliriz.",
    interactionHint:
      "Sanal Işığı Yak düğmesine basarak LED'i yak!",
    videoUrl: "",
    videoTitle: "LED Bağlantısı Adım Adım",
    videoSteps: [
      {
        step: 1,
        label: "Bacakları Ayırt Et",
        detail:
          "Uzun bacak Artı (+), kısa bacak ise Eksi (−) ucudur.",
        pinFrom: "Uzun (+)",
        pinTo: "Kısa (−)",
        polarity: "signal",
      },
      {
        step: 2,
        label: "Uzun Bacak (+) → Direnç → Dijital Pin",
        detail:
          "Uzun bacağı 220Ω direnç üzerinden Arduino'nun dijital pinine bağla.",
        pinFrom: "Dijital Pin → Direnç",
        pinTo: "LED (+)",
        polarity: "positive",
      },
      {
        step: 3,
        label: "Kısa Bacak (−) → GND",
        detail:
          "Kısa bacağı mavi kabloyla breadboard'un (−) GND hattına bağla.",
        pinFrom: "LED (−)",
        pinTo: "Breadboard (−)",
        polarity: "negative",
      },
    ],
  },
  {
    id: 7,
    title: "Buzzer (Ses)",
    metaphor: "Elektronik Düdük",
    screenText:
      'Buzzer: Projemizin ses çıkarmasını, alarm çalmasını veya basit melodiler üretmesini sağlayan elektronik bir düdüktür. Üzerinde artı (+) işareti olan bacağını dijital pine, diğer bacağını GND hattına taktığımızda "bip-bip" ya da "ding-dong" gibi seslerle bize haber verir.',
    audioText:
      'Buzzer, projemizin ses çıkarmasını, alarm çalmasını veya basit melodiler üretmesini sağlayan elektronik bir düdüktür. Üzerinde artı işareti olan bacağını dijital pine, diğer bacağını GND hattına taktığımızda bip-bip ya da ding-dong gibi seslerle bize haber verir.',
    interactionHint:
      "Düdüğü Çal düğmesine bas! Sessiz modda ses dalgalarını izle.",
    videoUrl: "",
    videoTitle: "Buzzer Bağlantısı Nasıl Yapılır?",
    videoSteps: [
      {
        step: 1,
        label: "Artı (+) İşaretini Bul",
        detail:
          "Buzzer'ın üstündeki (+) işaretinin altındaki bacak artı ucudur ve dijital pine bağlanır.",
        pinFrom: "Buzzer (+)",
        pinTo: "Dijital Pin",
        polarity: "positive",
      },
      {
        step: 2,
        label: "Eksi (−) Bacak → GND",
        detail:
          "Diğer bacağı breadboard'un (−) GND hattına bağla.",
        pinFrom: "Buzzer (−)",
        pinTo: "Breadboard (−)",
        polarity: "negative",
      },
    ],
  },
  {
    id: 8,
    title: "Buton (Düğme)",
    metaphor: "Kapı Zili",
    screenText:
      'Buton: Tıpkı evimizdeki kapı zili ya da lamba anahtarı gibi, parmağımızla bastığımızda elektriğe "geç!" diye yol veren bir düğmedir. Onu kullanarak LED\'i sadece bastığımızda yakabilir, bir oyunu başlatabilir ya da Arduino\'ya komut verebiliriz.',
    audioText:
      'Buton, tıpkı evimizdeki kapı zili ya da lamba anahtarı gibi, parmağımızla bastığımızda elektriğe geç diye yol veren bir düğmedir. Onu kullanarak LED\'i sadece bastığımızda yakabilir, bir oyunu başlatabilir ya da Arduino\'ya komut verebiliriz.',
    interactionHint:
      "Kapı Ziline Bas düğmesine tıklayarak devreden akım geçir!",
    videoUrl: "",
    videoTitle: "4 Bacaklı Buton Bağlantısı",
    videoSteps: [
      {
        step: 1,
        label: "Orta Kanala Köprü Gibi Tak",
        detail:
          "Butonun iki bacağı üst tarafa, iki bacağı alt tarafa gelecek şekilde orta boşluğa yerleştir.",
        pinFrom: "Üst Bacaklar",
        pinTo: "Alt Bacaklar",
        polarity: "signal",
      },
      {
        step: 2,
        label: "5V ve Dijital Pin Bağlantısı",
        detail:
          "Bir bacağa (+) 5V ver, çaprazındaki bacağı Arduino Dijital Pin 2'ye bağla.",
        pinFrom: "5V / D2",
        pinTo: "10K → GND",
        polarity: "positive",
      },
    ],
  },
  {
    id: 9,
    title: "LDR (Işık Sensörü)",
    metaphor: "Elektronik Göz",
    screenText:
      "LDR (Işık Sensörü): Projemizin odanın ne kadar aydınlık ya da karanlık olduğunu hisseden elektronik gözüdür. Hava karardığında otomatik yanan bir gece lambası ya da güneş doğduğunda kapanan bir sokak lambası yapmak için onu Analog (A0) pinine bağlayıp ışık miktarını ölçebiliriz.",
    audioText:
      "LDR Işık Sensörü, projemizin odanın ne kadar aydınlık ya da karanlık olduğunu hisseden elektronik gözüdür. Hava karardığında otomatik yanan bir gece lambası ya da güneş doğduğunda kapanan bir sokak lambası yapmak için onu Analog A0 pinine bağlayıp ışık miktarını ölçebiliriz.",
    interactionHint:
      "Güneş / Ay kaydırıcısını hareket ettirerek ışık değerini değiştir!",
    videoUrl: "",
    videoTitle: "LDR Işık Sensörü Bağlantısı",
    videoSteps: [
      {
        step: 1,
        label: "Bir Bacak → 5V (+)",
        detail:
          "LDR'nin yönü yoktur. Bir bacağını turuncu kabloyla (+) 5V hattına bağla.",
        pinFrom: "LDR Bacak 1",
        pinTo: "Breadboard (+)",
        polarity: "positive",
      },
      {
        step: 2,
        label: "Diğer Bacak → A0 ve 10K Dirençle GND",
        detail:
          "İkinci bacağı hem Arduino A0 pinine hem de 10K direnç üzerinden (−) GND hattına bağla.",
        pinFrom: "LDR Bacak 2",
        pinTo: "A0 & 10K→GND",
        polarity: "signal",
      },
    ],
  },
  {
    id: 10,
    title: "Potansiyometre",
    metaphor: "Kontrol Topuzu",
    screenText:
      "Potansiyometre, tıpkı radyodaki ses açma kısma düğmesi gibi çevirdikçe elektrik miktarını ayarabildiğimiz bir kontrol topuzudur. Onu sağa ya da sola çevirerek bir LED'in parlaklığını kısabilir, bir buzzer'ın sesini değiştirebilir ya da Analog (A0) pininden 0'dan 1023'e kadar farklı sayılar okuyabiliriz.",
    audioText:
      "Potansiyometre, tıpkı radyodaki ses açma kısma düğmesi gibi çevirdikçe elektrik miktarını ayarabildiğimiz bir kontrol topuzudur. Onu sağa ya da sola çevirerek bir LED'in parlaklığını kısabilir, bir buzzer'ın sesini değiştirebilir ya da Analog A0 pininden sıfırdan bin yirmi üçe kadar farklı sayılar okuyabiliriz.",
    interactionHint:
      "Döner düğmeyi çevirerek 0–1023 arasındaki sayısal değeri canlı değiştir!",
    videoUrl: "",
    videoTitle: "Potansiyometre Bağlantısı",
    videoSteps: [
      {
        step: 1,
        label: "Sol Kenar Bacak → 5V (+)",
        detail: "En soldaki bacağı turuncu kabloyla (+) 5V hattına bağla.",
        pinFrom: "Sol Bacak",
        pinTo: "Breadboard (+)",
        polarity: "positive",
      },
      {
        step: 2,
        label: "Orta Bacak → Analog A0",
        detail:
          "Tam ortadaki bacağı sinyal kablosuyla Arduino Analog A0 pinine bağla.",
        pinFrom: "Orta Bacak",
        pinTo: "Arduino A0",
        polarity: "signal",
      },
      {
        step: 3,
        label: "Sağ Kenar Bacak → GND (−)",
        detail: "En sağdaki bacağı mavi kabloyla (−) GND hattına bağla.",
        pinFrom: "Sağ Bacak",
        pinTo: "Breadboard (−)",
        polarity: "negative",
      },
    ],
  },
];
