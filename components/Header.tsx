"use client";
import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { waLink } from "@/lib/site";
import ScrollLink from "./ScrollLink";

const nav = [["#layanan", "Layanan"], ["#solusi", "Solusi"], ["#proses", "Proses"], ["#kontak", "Kontak"]];

function setTheme(t: "light" | "dark") {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch { }
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const seg = "grid h-7 w-7 place-items-center rounded-full text-muted transition-colors";
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <ScrollLink href="#" aria-label="FDS Network beranda">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-light.png" alt="FDS Network IT Solution" className="logo-light h-9 w-auto" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-dark.png" alt="FDS Network IT Solution" className="logo-dark h-9 w-auto" />
        </ScrollLink>
        <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
          {nav.map(([h, l]) => <ScrollLink key={h} href={h} className="hover:text-brand">{l}</ScrollLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <div role="group" aria-label="Pilih tema" className="flex rounded-full border border-line p-0.5">
            <button aria-label="Tema terang" onClick={() => setTheme("light")} className={`t-light ${seg}`}><Sun size={15} /></button>
            <button aria-label="Tema gelap" onClick={() => setTheme("dark")} className={`t-dark ${seg}`}><Moon size={15} /></button>
          </div>
          <a href={waLink()} className="hidden rounded-full bg-brand px-4 py-1.5 text-sm font-medium text-white hover:opacity-90 sm:block">Konsultasi</a>
          <button className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="grid gap-1 border-t border-line bg-bg px-4 pb-4 pt-2 md:hidden">
          {nav.map(([h, l]) => (
            <ScrollLink key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-muted hover:bg-brand/10 hover:text-brand">{l}</ScrollLink>
          ))}
          <a href={waLink()} className="mt-1 rounded-full bg-brand py-2.5 text-center font-medium text-white">Konsultasi via WhatsApp</a>
        </nav>
      )}
    </header>
  );
}
