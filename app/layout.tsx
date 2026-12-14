import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Plus Jakarta Sans: huruf modern yang dirancang untuk identitas kota Jakarta, satu keluarga untuk judul dan teks.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "FDS Network | Future Data Speed & IT Solutions",
  description: "IT solutions, system integrator, dan mitra smart village: jaringan, CCTV, telepon, website desa, dan pengadaan perangkat TIK untuk bisnis, instansi, dan desa.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// Set tema sebelum halaman tampil agar tidak berkedip
const themeScript = `(function(){try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={jakarta.variable}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
