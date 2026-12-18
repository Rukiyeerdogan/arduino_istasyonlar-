import type { Metadata } from "next";
import { Lexend, Atkinson_Hyperlegible, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "@/context/AccessibilityContext";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Arduino Kaşifi — Etkileşimli ve Kapsayıcı Elektronik İnfografiği",
  description:
    "8–12 yaş grubu ve özel gereksinimli öğrenciler için Evrensel Öğrenme Tasarımı (UDL) ilkeleriyle hazırlanmış 10 adımlık etkileşimli Arduino öğrenme materyali ve sensör/proje atölyesi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${lexend.variable} ${atkinson.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <AccessibilityProvider>{children}</AccessibilityProvider>
      </body>
    </html>
  );
}
