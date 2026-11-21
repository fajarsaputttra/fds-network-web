"use client";
import { useState } from "react";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa6";
import { MapPin, Navigation, Send } from "lucide-react";
import { site, waLink } from "@/lib/site";

const needs = ["Managed service", "Jaringan dan WiFi", "CCTV", "Telepon", "IT solutions", "Pelatihan"];

export default function Contact() {
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const msg = `Halo FDS Network, saya ${name || "calon klien"}. Saya ingin konsultasi: ${picked.length ? picked.join(", ") : "kebutuhan jaringan/IT"}.`;
  const d = site.mapDelta;
  const bbox = [site.lng - d, site.lat - d * 0.6, site.lng + d, site.lat + d * 0.6].join(",");
  const socials = [
    { href: waLink(), label: "WhatsApp", sub: site.phoneLabel, Icon: FaWhatsapp, color: "#25D366" },
    { href: `https://instagram.com/${site.instagram}`, label: "Instagram", sub: `@${site.instagram}`, Icon: FaInstagram, color: "#E4405F" },
    { href: `https://tiktok.com/@${site.tiktok}`, label: "TikTok", sub: `@${site.tiktok}`, Icon: FaTiktok, color: "currentColor" },
  ];
  const btn = "inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium hover:border-accent hover:text-accent";

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="glass rounded-2xl p-4 sm:p-5">
        <h3 className="font-display font-semibold">Pilih kebutuhan Anda</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {needs.map((n) => (
            <button key={n} type="button" aria-pressed={picked.includes(n)} onClick={() => toggle(n)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${picked.includes(n) ? "border-brand bg-brand text-white" : "border-line text-muted hover:border-accent"}`}>
              {n}
            </button>
          ))}
        </div>
        <label className="mt-4 block text-sm text-muted" htmlFor="nama">Nama Anda</label>
        <input id="nama" value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Budi"
          className="mt-1 w-full rounded-xl border border-line bg-transparent px-3 py-2.5 outline-none focus:border-accent" />
        <a href={waLink(msg)} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand py-3 font-medium text-white hover:opacity-90">
          <Send size={16} /> Kirim lewat WhatsApp
        </a>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
          {socials.map(({ href, label, sub, Icon, color }) => (
            <a key={label} href={href} aria-label={`${label} ${sub}`} className={btn}>
              <Icon size={16} style={{ color }} /> {label}
            </a>
          ))}
        </div>
      </div>

      <div className="glass flex flex-col overflow-hidden rounded-2xl">
        <iframe title="Lokasi FDS Network" loading="lazy" className="map-frame min-h-64 w-full flex-1 border-0"
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${site.lat}%2C${site.lng}`} />
        <div className="flex flex-wrap items-center justify-between gap-2 p-3 text-sm">
          <span className="flex items-center gap-2"><MapPin size={16} className="text-accent" /> {site.address}</span>
          <span className="flex gap-2">
            <a className={btn} href={`https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}`}>Buka peta</a>
            <a className={btn} href={`https://www.google.com/maps/dir/?api=1&destination=${site.lat},${site.lng}`}><Navigation size={13} /> Rute</a>
          </span>
        </div>
      </div>
    </div>
  );
}
