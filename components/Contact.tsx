"use client";
import { useEffect, useState } from "react";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa6";
import { MapPin, Navigation, Send, Check, CheckCheck } from "lucide-react";
import { site, waLink } from "@/lib/site";

const needs = ["Jaringan dan WiFi", "CCTV", "Telepon", "Managed service", "System integrator", "Smart village", "Website desa", "Pengadaan", "Pelatihan"];

export default function Contact() {
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const msg = `Halo FDS Network, saya ${name || "calon klien"}${place ? ` dari ${place}` : ""}. Saya ingin konsultasi: ${picked.length ? picked.join(", ") : "kebutuhan jaringan/IT"}.`;

  // Tampilkan "mengetik..." sebentar setiap pesan berubah
  useEffect(() => {
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 450);
    return () => clearTimeout(t);
  }, [msg]);

  const d = site.mapDelta;
  const bbox = [site.lng - d, site.lat - d * 0.6, site.lng + d, site.lat + d * 0.6].join(",");
  const socials = [
    { href: waLink(), label: "WhatsApp", sub: site.phoneLabel, Icon: FaWhatsapp, color: "#25D366" },
    { href: `https://instagram.com/${site.instagram}`, label: "Instagram", sub: `@${site.instagram}`, Icon: FaInstagram, color: "#E4405F" },
    { href: `https://tiktok.com/@${site.tiktok}`, label: "TikTok", sub: `@${site.tiktok}`, Icon: FaTiktok, color: "currentColor" },
  ];
  const btn = "inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-fg";
  const input = "mt-1.5 w-full rounded-xl border border-line bg-panel px-4 py-3 outline-none transition-all focus:border-brand focus:shadow-[0_0_0_4px_rgb(var(--rgb-brand)/0.12)]";
  const time = "09.41";

  return (
    <div className="grid gap-5">
      <div className="grid gap-5 lg:grid-cols-[1fr_340px] lg:items-center">
        {/* Form */}
        <div className="rounded-3xl border border-line bg-bg p-5 sm:p-7">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-bold tracking-tight">Pilih kebutuhan Anda</h3>
            <span className="text-sm text-muted tabular-nums">{picked.length} dipilih</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {needs.map((n) => {
              const on = picked.includes(n);
              return (
                <button key={n} type="button" aria-pressed={on} onClick={() => toggle(n)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-300 active:scale-95 ${on
                    ? "border-brand bg-brand text-white shadow-[0_8px_20px_-10px_rgb(var(--rgb-brand))]" : "border-line bg-panel hover:-translate-y-0.5 hover:border-fg/40"}`}>
                  <span className={`grid h-4 w-4 place-items-center rounded-full transition-all duration-300 ${on ? "scale-100 bg-white text-brand" : "scale-75 bg-fg/15"}`}>
                    {on && <Check size={11} strokeWidth={3.5} />}
                  </span>
                  {n}
                </button>
              );
            })}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">Nama Anda
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Budi" className={input} />
            </label>
            <label className="block text-sm font-medium">Lokasi <span className="font-normal text-muted">(opsional)</span>
              <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Contoh: Way Halim" className={input} />
            </label>
          </div>
          <a href={waLink(msg)} className="group mt-6 flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgb(var(--rgb-brand))]">
            <Send size={16} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:translate-x-1" /> Kirim lewat WhatsApp
          </a>
          <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
            {socials.map(({ href, label, sub, Icon, color }) => (
              <a key={label} href={href} aria-label={`${label} ${sub}`} className={btn}>
                <Icon size={16} style={{ color }} /> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Pratinjau pesan di ponsel */}
        <div className="mx-auto w-full max-w-[340px]" aria-live="polite">
          <p className="mb-3 text-center text-sm text-muted">Pratinjau pesan Anda</p>
          <div className="phone rounded-[2.6rem] bg-[#0b1033] p-2.5 shadow-[0_30px_60px_-30px_rgb(var(--rgb-brand))]">
            <div className="overflow-hidden rounded-[2.1rem] bg-[#ece5dd] dark:bg-[#0b141a]">
              <div className="flex items-center gap-3 bg-[#075e54] px-4 pb-3 pt-6 text-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo-dark.png" alt="" className="h-9 w-9 rounded-full bg-[#050a30] object-contain p-0.5" />
                <div className="leading-tight">
                  <p className="text-sm font-semibold">{site.name}</p>
                  <p className="text-[11px] opacity-80">{typing ? "Anda sedang mengetik..." : site.phoneLabel}</p>
                </div>
              </div>
              <div className="chat-bg flex min-h-[300px] flex-col gap-2 px-3 py-4">
                <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-[13px] text-[#111b21] shadow-sm dark:bg-[#202c33] dark:text-[#e9edef]">
                  Halo! Ada kebutuhan jaringan atau IT yang bisa kami bantu?
                  <span className="ml-2 text-[10px] opacity-50">{time}</span>
                </div>
                {typing ? (
                  <div className="self-end rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-4 py-3 dark:bg-[#005c4b]">
                    <span className="typing flex gap-1"><i /><i /><i /></span>
                  </div>
                ) : (
                  <div key={msg} className="bubble-in max-w-[88%] self-end rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[13px] text-[#111b21] shadow-sm dark:bg-[#005c4b] dark:text-[#e9edef]">
                    {msg}
                    <span className="ml-2 inline-flex items-center gap-0.5 text-[10px] opacity-60">{time} <CheckCheck size={13} className="text-[#53bdeb]" /></span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 px-3 pb-4">
                <span className="flex-1 truncate rounded-full bg-white px-4 py-2.5 text-[13px] text-[#667781] dark:bg-[#202c33] dark:text-[#8696a0]">Ketik pesan</span>
                <a href={waLink(msg)} aria-label="Kirim lewat WhatsApp" className="grid h-10 w-10 place-items-center rounded-full bg-[#00a884] text-white transition-transform hover:scale-110 active:scale-95">
                  <Send size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lokasi */}
      <div className="grid overflow-hidden rounded-3xl border border-line bg-bg md:grid-cols-[1.4fr_1fr]">
        <iframe title="Lokasi FDS Network" loading="lazy" className="map-frame h-56 w-full border-0 md:h-full md:min-h-56"
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${site.lat}%2C${site.lng}`} />
        <div className="flex flex-col justify-center gap-4 p-6">
          <span className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-signal text-white"><MapPin size={18} /></span>
            <span>
              <span className="block text-sm text-muted">Kantor kami</span>
              <span className="block text-lg font-bold tracking-tight">{site.address}</span>
            </span>
          </span>
          <span className="flex flex-wrap gap-2">
            <a className={btn} href={`https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}`}>Buka peta</a>
            <a className={btn} href={`https://www.google.com/maps/dir/?api=1&destination=${site.lat},${site.lng}`}><Navigation size={13} /> Rute ke kantor</a>
          </span>
        </div>
      </div>
    </div>
  );
}
