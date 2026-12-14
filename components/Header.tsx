"use client";
import { useEffect, useState } from "react";
import { Sun, Moon, ArrowUpRight, LayoutGrid, Landmark, Wrench, MessageCircle } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa6";
import { site, waLink } from "@/lib/site";
import ScrollLink from "./ScrollLink";

const nav = [
  { href: "#layanan", label: "Layanan", sub: "IT solutions, system integrator, mitra desa", icon: LayoutGrid, color: "#ef7d1a" },
  { href: "#desa", label: "Smart village", sub: "Website desa, WiFi publik, IoT desa", icon: Landmark, color: "#2b6cf0" },
  { href: "#solusi", label: "Solusi", sub: "Internet putus, lambat, kabel, WiFi", icon: Wrench, color: "#1f9a4b" },
  { href: "#kontak", label: "Kontak", sub: "Kirim kebutuhan lewat WhatsApp", icon: MessageCircle, color: "#a0623a" },
];

function setTheme(t: "light" | "dark") {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch { }
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");

  // Header berubah saat digulir, dan menu menandai bagian yang sedang dilihat
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    const ids = ["layanan", "solusi", "kontak"];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCurrent(`#${e.target.id}`)), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  // Kunci gulir halaman saat menu terbuka, tutup dengan Esc
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);

  const seg = "grid h-7 w-7 place-items-center rounded-md text-muted transition-colors";

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${open
      ? "border-b border-line bg-bg" /* tanpa blur agar panel menu fixed tetap penuh layar */
      : scrolled ? "border-b border-line bg-bg/80 shadow-[0_8px_30px_-20px_rgb(var(--rgb-fg)/0.35)] backdrop-blur-xl" : "border-b border-transparent bg-bg"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <ScrollLink href="#" aria-label="FDS Network beranda" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-light.png" alt="FDS Network IT Solution" className="logo-light h-11 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-dark.png" alt="FDS Network IT Solution" className="logo-dark h-11 w-auto" />
        </ScrollLink>

        <nav className="relative hidden items-center gap-1 rounded-full border border-line bg-panel/60 p-1 text-sm font-medium md:flex">
          {nav.map((n) => (
            <ScrollLink key={n.href} href={n.href}
              className={`rounded-full px-4 py-1.5 transition-colors ${current === n.href ? "bg-fg text-bg" : "hover:bg-fg/5"}`}>{n.label}</ScrollLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div role="group" aria-label="Pilih tema" className="hidden rounded-lg border border-line p-0.5 sm:flex">
            <button aria-label="Tema terang" onClick={() => setTheme("light")} className={`t-light ${seg}`}><Sun size={15} /></button>
            <button aria-label="Tema gelap" onClick={() => setTheme("dark")} className={`t-dark ${seg}`}><Moon size={15} /></button>
          </div>
          <a href={waLink()} className="hidden rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 sm:block">Konsultasi</a>
          {/* Tombol menu: dua garis yang berubah jadi silang */}
          <button className={`relative grid h-10 w-10 place-items-center rounded-full transition-colors md:hidden ${open ? "bg-fg text-bg" : "border border-line"}`}
            aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <span className={`absolute h-[2px] w-[18px] rounded-full bg-current transition-all duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-[2px] rounded-full bg-current transition-all duration-300 ${open ? "w-[18px] -rotate-45" : "w-[12px] translate-x-[3px] translate-y-[4px]"}`} />
          </button>
        </div>
      </div>

      {/* Menu HP: panel layar penuh */}
      <div id="mobile-menu" className={`fixed inset-x-0 bottom-0 top-16 md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-bg/95 backdrop-blur-xl transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
        <div className="relative flex h-full flex-col overflow-y-auto px-5 pb-6 pt-4">
          <nav className="grid grid-cols-1 gap-2">
            {nav.map((n, i) => {
              const Icon = n.icon;
              const on = current === n.href;
              return (
                <ScrollLink key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}
                  style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms", ["--c" as string]: n.color }}
                  className={`group flex min-w-0 items-center gap-4 rounded-2xl border p-4 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"} ${on
                    ? "border-[var(--c)] bg-panel shadow-[0_12px_30px_-18px_var(--c)]" : "border-line bg-panel/70 active:scale-[.98]"}`}>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white" style={{ background: n.color }}><Icon size={22} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-bold tracking-tight">{n.label}</span>
                    <span className="block text-sm leading-snug text-muted">{n.sub}</span>
                  </span>
                  <ArrowUpRight size={20} className="shrink-0 text-muted transition-transform group-active:rotate-45" />
                </ScrollLink>
              );
            })}
          </nav>

          <div className={`mt-auto pt-6 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} style={{ transitionDelay: open ? "340ms" : "0ms" }}>
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-muted">Tampilan</span>
              <div role="group" aria-label="Pilih tema" className="flex rounded-full border border-line p-1">
                <button tabIndex={open ? 0 : -1} onClick={() => setTheme("light")} className="t-light flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-muted"><Sun size={15} /> Terang</button>
                <button tabIndex={open ? 0 : -1} onClick={() => setTheme("dark")} className="t-dark flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-muted"><Moon size={15} /> Gelap</button>
              </div>
            </div>
            <a href={waLink()} tabIndex={open ? 0 : -1} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand py-4 text-lg font-semibold text-white active:scale-[.98]">
              <FaWhatsapp size={20} /> Konsultasi via WhatsApp
            </a>
            <div className="mt-4 flex items-center justify-between text-sm text-muted">
              <span>{site.phoneLabel}</span>
              <span className="flex gap-4 text-lg">
                <a tabIndex={open ? 0 : -1} aria-label="Instagram" href={`https://instagram.com/${site.instagram}`}><FaInstagram /></a>
                <a tabIndex={open ? 0 : -1} aria-label="TikTok" href={`https://tiktok.com/@${site.tiktok}`}><FaTiktok /></a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
