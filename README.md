# Arduino Kaşifi — Etkileşimli ve Kapsayıcı Elektronik İnfografiği

8–12 yaş grubu ve özel gereksinimli öğrenciler için **Evrensel Öğrenme Tasarımı (UDL)** ilkeleri doğrultusunda Next.js (App Router + TypeScript + Tailwind CSS) ile geliştirilmiş web tabanlı dijital eğitim materyali.

## Özellikler

- **Üst Erişilebilirlik Çubuğu**:
  - **Duyusal Modlar**: Hepsi Açık, Sadece Ses (İşitsel Mod), Sadece Görsel ve Yazı (Sessiz Mod)
  - **Yazı Boyutu**: Normal / Büyük (`A+`) / Çok Büyük (`A++`)
  - **Disleksi Dostu Tema**: Atkinson Hyperlegible + Lexend yazı tipi, artırılmış harf/satır aralığı
  - **Düşük Işık / Hassasiyet Modu**: Parlamasız koyu gri zemin ve yumuşak kontrast
  - **Odak / Dikkat Dostu Mod**: Süslemeleri ve hareketleri gizleyerek dikkati tek istasyonda toplar
- **10 İstasyonlu Temel Eğitim**: Arduino Uno Pinleri, Jumper Kablolar (+ eşleştirme oyunu), Breadboard (Röntgen Modu), Güç Bağlantısı, Direnç karşılaştırması, LED, Buzzer (Web Audio bip + görsel dalga), Buton, LDR ışık kaydırıcısı ve Potansiyometre.
- **Her İstasyonda Bağlantı Videosu ("Nasıl Bağlanır?")**: Harici MP4 veya YouTube videolarını destekler; video eklenmemişse yerleşik adım adım animasyonlu bağlantı rehberini oynatır.
- **Sensör & Proje Atölyesi (Genişletilebilir Alan)**: 10 adımlık eğitimden sonra yeni sensörler ve projeler eklemek için hem uygulama içi form (JSON dışa aktarım destekli) hem de kod tabanlı şablon yapısı sunar.

## Video Nasıl Eklenir?

1. **Yerel MP4 dosyası ile**: Videoyu `public/videos/istasyon-1.mp4` şeklinde kaydedin ve `src/data/stations.ts` içinde ilgili istasyonun `videoUrl` alanına `"/videos/istasyon-1.mp4"` yazın.
2. **YouTube bağlantısı ile**: `src/data/stations.ts` içindeki `videoUrl` alanına doğrudan YouTube linkini (`https://www.youtube.com/watch?v=...`) yapıştırın.

## Yeni Sensör veya Proje Nasıl Eklenir?

- **Uygulama İçinden**: Üst menüden **Sensör & Proje Atölyesi** sekmesine geçip **Yeni Sensör / Proje Ekle** düğmesini kullanabilirsiniz (tarayıcıda saklanır ve JSON olarak indirilebilir).
- **Kalıcı Olarak (GitHub / Vercel için)**: `src/data/modules.ts` dosyasındaki `STARTER_MODULES` dizisine yeni modül nesnesi ekleyin.

## GitHub ve Vercel ile Yayınlama

1. Projeyi GitHub deposuna gönderin (`git init`, `git add .`, `git commit -m "ilk sürüm"`, `git push`).
2. [Vercel](https://vercel.com) hesabınızdan **Add New Project** diyerek GitHub deponuzu seçin.
3. Framework olarak **Next.js** otomatik tanınır; ek ayar gerekmeden **Deploy** butonuna basın.
