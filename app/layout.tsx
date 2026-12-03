import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IME Roleplay • Player Monitor",
  description: "Pantau player online IME Roleplay secara realtime.",
};

// viewport-fit=cover dipakai karena UI memakai env(safe-area-inset-*)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07111F",
};

// Pasang tema sebelum paint supaya tidak berkedip (default: Natal; hormati pilihan user yang sudah tersimpan)
const THEME_BOOT = `try{var s=JSON.parse(localStorage.getItem('ime-settings')||'null');var t=localStorage.getItem('ime-xmas-2026')&&s&&s.theme?s.theme:'natal';document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" data-theme="natal" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
