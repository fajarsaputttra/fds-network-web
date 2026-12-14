"use client";
import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  Wifi, Cctv, Phone, Activity, GraduationCap, Network, HardDrive, ShieldCheck, PhoneCall, DoorOpen,
  Globe2, FileText, Lamp, Waves, RadioTower, ArrowUpRight, type LucideIcon,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { waLink } from "@/lib/site";
import OfficeScene from "./scenes/OfficeScene";
import RackScene from "./scenes/RackScene";
import VillageScene from "./scenes/VillageScene";
import type { SceneProps } from "./scenes/kit";

// pin: posisi penanda di ilustrasi, dalam persen (x dari kiri, y dari atas)
type Mod = { label: string; icon: LucideIcon; text: string; pin: [number, number] };
type Lane = {
  id: string; title: string; who: string; color: string; summary: string;
  scene: ComponentType<SceneProps>; sceneLabel: string;
  modules: Mod[]; stepsTitle: string; steps: { t: string; d: string }[];
};

// Semua isi tab ada di sini. Ubah teks, ikon, posisi pin, atau tahapan sesuai kebutuhan.
const lanes: Lane[] = [
  {
    id: "it", title: "IT solutions", who: "Kantor, toko, SOHO, usaha rumahan", color: "#ef7d1a",
    summary: "Jaringan, CCTV, dan telepon yang dipasang rapi lalu dirawat berkala, supaya usaha Anda tidak berhenti karena urusan IT.",
    scene: OfficeScene, sceneLabel: "Denah kantor",
    modules: [
      { label: "Jaringan & WiFi", icon: Wifi, pin: [33, 26], text: "LAN dan kabel terstruktur dari rak ke tiap ruangan, access point dihitung dari denah agar WiFi menjangkau seluruh area." },
      { label: "CCTV", icon: Cctv, pin: [11, 15], text: "Titik kamera direncanakan dari denah supaya sudut mati tertutup. Rekaman tersimpan aman dan bisa dipantau dari ponsel." },
      { label: "Telepon & PABX", icon: Phone, pin: [70, 46], text: "Telepon di tiap meja tersambung ke PABX: extension antar ruangan, transfer panggilan, dan jalur keluar yang tertata." },
      { label: "Managed service", icon: Activity, pin: [92, 43], text: "Rak dan perangkat dipantau terus. Gangguan terdeteksi lebih awal dan perawatan dijadwalkan rutin." },
      { label: "Pelatihan", icon: GraduationCap, pin: [79, 33], text: "Course jaringan dan sharing knowledge untuk tim Anda di ruang rapat, dari dasar sampai konfigurasi." },
    ],
    stepsTitle: "Tahapan pengerjaan",
    steps: [
      { t: "Konsultasi", d: "Ceritakan kebutuhan dan kendala jaringan Anda." },
      { t: "Survei lokasi", d: "Cek ruangan, jalur kabel, dan perangkat yang ada." },
      { t: "Instalasi", d: "Pemasangan, konfigurasi, dan pengujian sampai stabil." },
      { t: "Perawatan", d: "Pemantauan dan dukungan teknis setelah instalasi." },
    ],
  },
  {
    id: "si", title: "System integrator", who: "Perusahaan, sekolah, gedung", color: "#1f9a4b",
    summary: "Banyak sistem, banyak merek, satu rancangan. Kami menyatukan semuanya dan menjadi satu penanggung jawab.",
    scene: RackScene, sceneLabel: "Rak dan perangkat",
    modules: [
      { label: "Jaringan inti", icon: Network, pin: [33, 7], text: "Router, firewall, dan core switch dengan VLAN yang memisahkan lalu lintas tiap divisi atau sistem." },
      { label: "WiFi enterprise", icon: RadioTower, pin: [83, 5], text: "Access point plafon dengan controller terpusat: roaming mulus antar ruangan dan SSID terpisah untuk tamu." },
      { label: "Server & storage", icon: HardDrive, pin: [45, 61], text: "Server, NAS, dan backup yang terhubung ke jaringan dengan hak akses yang jelas untuk tiap pengguna." },
      { label: "Keamanan", icon: ShieldCheck, pin: [96, 30], text: "Kamera IP tersambung ke NVR dan firewall, terpantau dari satu ruang kendali." },
      { label: "Telepon IP", icon: PhoneCall, pin: [88, 44], text: "Telepon berbasis IP yang menyatu dengan jaringan data, mendapat daya dari PoE switch, bisa antar gedung atau cabang." },
      { label: "Akses & absensi", icon: DoorOpen, pin: [86, 64], text: "Akses pintu kartu dan mesin absensi sidik jari yang datanya masuk ke server yang sama." },
    ],
    stepsTitle: "Tahapan integrasi",
    steps: [
      { t: "Audit sistem", d: "Petakan perangkat dan sistem yang sudah berjalan." },
      { t: "Desain integrasi", d: "Topologi, alamat IP, dan pembagian jaringan." },
      { t: "Instalasi", d: "Pengadaan perangkat, pemasangan, dan konfigurasi." },
      { t: "Uji integrasi", d: "Semua sistem diuji bersama, bukan satu per satu." },
      { t: "Serah terima", d: "Dokumentasi, label, dan gambar jalur diserahkan." },
    ],
  },
  {
    id: "desa", title: "Mitra desa & instansi", who: "Pemerintah desa, kelurahan, instansi", color: "#2b6cf0",
    summary: "Smart village dimulai dari balai desa: layanan digital untuk warga dan perangkat IoT yang menjaga desa siang dan malam.",
    scene: VillageScene, sceneLabel: "Desa",
    modules: [
      { label: "Website desa", icon: Globe2, pin: [64, 22], text: "Profil desa, berita kegiatan, transparansi APBDes, data desa, serta potensi wisata dan UMKM warga dalam satu alamat resmi." },
      { label: "Surat online", icon: FileText, pin: [10, 52], text: "Warga mengajukan surat keterangan dari rumah lewat ponsel, perangkat desa memproses dan mencetaknya dari balai." },
      { label: "WiFi publik", icon: Wifi, pin: [88, 24], text: "Menara dan titik internet untuk balai desa, sekolah, dan area umum, lengkap dengan pengaturan pengguna." },
      { label: "CCTV desa", icon: Cctv, pin: [73, 52], text: "Pantau jalan masuk, titik rawan, dan fasilitas umum. Rekaman tersimpan di balai dan bisa dilihat dari ponsel." },
      { label: "Lampu jalan pintar", icon: Lamp, pin: [33, 78], text: "Lampu jalan menyala otomatis saat gelap dan bisa dijadwalkan dari balai, hemat listrik dan mudah dipantau." },
      { label: "Sensor banjir", icon: Waves, pin: [93, 64], text: "Sensor ketinggian air di sungai mengirim peringatan ke perangkat desa dan warga sebelum air meluap." },
    ],
    stepsTitle: "Tahapan pengadaan",
    steps: [
      { t: "Survei kebutuhan", d: "Cek lokasi, perangkat yang ada, dan prioritas desa." },
      { t: "Spesifikasi & RAB", d: "Spesifikasi teknis dan biaya sesuai pagu anggaran." },
      { t: "Penawaran", d: "Dokumen penawaran resmi untuk proses pengadaan." },
      { t: "Instalasi", d: "Barang dipasang, dikonfigurasi, dan diuji di lokasi." },
      { t: "Serah terima", d: "Berita acara serah terima dan pelatihan operator." },
    ],
  },
];

// Merek perangkat yang ditampilkan pada lini System integrator. Sesuaikan dengan merek yang benar-benar Anda tangani.
const brands = ["Ruijie", "Reyee", "TP-Link Omada", "Ubiquiti UniFi", "MikroTik", "Cisco", "Aruba", "Hikvision", "Dahua", "Grandstream", "Yealink", "ZKTeco"];

const AUTO_MS = 4200; // lama tiap modul tampil saat putar otomatis

export default function LaneExplorer() {
  const [laneId, setLaneId] = useState("it");
  const [mod, setMod] = useState(0);
  const [motion, setMotion] = useState(false);
  const [auto, setAuto] = useState(true);     // putar otomatis antar modul
  const [paused, setPaused] = useState(false); // berhenti sementara saat kursor di diagram
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const lane = lanes.find((l) => l.id === laneId)!;
  const cur = lane.modules[mod];

  useEffect(() => {
    setMotion(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Tautan menu "#desa" membuka tab Mitra desa
    const pick = (e: Event) => { if ((e as CustomEvent<string>).detail === "#desa") choose("desa"); };
    if (location.hash === "#desa") setLaneId("desa");
    window.addEventListener("fds:nav", pick);
    return () => window.removeEventListener("fds:nav", pick);
  }, []);

  const choose = (id: string) => { setLaneId(id); setMod(0); setAuto(true); };
  const next = () => setMod((m) => (m + 1) % lane.modules.length);

  // Efek kedalaman: posisi kursor disimpan sebagai variabel CSS, tanpa render ulang
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // dihitung terhadap kolom diagram
    const el = e.currentTarget; if (!motion) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`); el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--px", `${(x / r.width - 0.5) * 2}`); el.style.setProperty("--py", `${(y / r.height - 0.5) * 2}`);
  };
  const onLeave = () => {
    const el = stage.current?.parentElement; if (el) { el.style.setProperty("--px", "0"); el.style.setProperty("--py", "0"); }
    setPaused(false);
  };
  const glow = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };
  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + lanes.length) % lanes.length;
    choose(lanes[n].id); tabs.current[n]?.focus();
  };

  return (
    <div style={{ ["--lane" as string]: lane.color }}>
      {/* Tab tiga lini */}
      <div role="tablist" aria-label="Lini kerja" className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 [scrollbar-width:none]">
        {lanes.map((l, i) => {
          const on = l.id === laneId;
          return (
            <button key={l.id} ref={(el) => { tabs.current[i] = el; }} role="tab" aria-selected={on} tabIndex={on ? 0 : -1}
              aria-controls="lane-panel" onClick={() => choose(l.id)} onKeyDown={(e) => onTabKey(e, i)} onPointerMove={glow}
              style={{ ["--c" as string]: l.color }}
              className={`group relative min-w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 sm:min-w-[45%] sm:p-6 lg:min-w-0 ${on
                ? "border-[var(--c)] bg-panel shadow-[0_18px_40px_-18px_var(--c)]"
                : "border-line bg-panel/60 hover:-translate-y-0.5 hover:border-[var(--c)]/60 hover:bg-panel"}`}>
              <span className="tab-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
              <span className={`absolute inset-x-0 top-0 h-1 origin-left bg-[var(--c)] transition-transform duration-500 ${on ? "scale-x-100" : "scale-x-25 group-hover:scale-x-50"}`} aria-hidden />
              <span className="relative flex items-start justify-between gap-3">
                <span>
                  <span className="block text-lg font-bold tracking-tight sm:text-xl">{l.title}</span>
                  <span className="mt-1 block text-sm text-muted">{l.who}</span>
                </span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-500 ${on ? "rotate-90 bg-[var(--c)] text-white" : "bg-fg/5 text-muted group-hover:rotate-45 group-hover:text-fg"}`}>
                  <ArrowUpRight size={18} />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Panel detail */}
      <div id="lane-panel" role="tabpanel" key={lane.id} className="lane-in mt-5 overflow-hidden rounded-3xl border border-line bg-panel">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          {/* Ilustrasi: beda untuk tiap lini */}
          <div className="stage relative overflow-hidden border-b border-line p-4 sm:p-6 lg:border-b-0 lg:border-r"
            onPointerEnter={() => setPaused(true)} onPointerLeave={onLeave} onPointerMove={onMove}>
            <span className="stage-light pointer-events-none absolute inset-0" aria-hidden />
            <div ref={stage} className="tilt scene-in relative mx-auto aspect-[5/4] w-full max-w-[600px]">
              <lane.scene active={mod} pick={(i) => { setMod(i); setAuto(false); }} motion={motion} />
              {/* Pin interaktif */}
              {lane.modules.map((m, i) => {
                const on = i === mod;
                const Icon = m.icon;
                return (
                  <button key={m.label} type="button" tabIndex={-1} aria-hidden title={m.label}
                    onClick={() => { setMod(i); setAuto(false); }} onMouseEnter={() => setMod(i)}
                    className="pin absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${m.pin[0]}%`, top: `${m.pin[1]}%`, animationDelay: `${300 + i * 80}ms` }}>
                    {on && motion && <span className="pin-pulse absolute inset-0 rounded-full bg-[var(--lane)]" />}
                    <span className={`relative grid h-7 w-7 place-items-center rounded-full border-2 shadow-md transition-all duration-300 sm:h-8 sm:w-8 ${on
                      ? "scale-110 border-white bg-[var(--lane)] text-white" : "border-white bg-fg text-bg hover:scale-110"}`}>
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Daftar modul */}
            <div className="mt-4 flex flex-wrap justify-center gap-1.5" role="group" aria-label={`Modul ${lane.title}`}>
              {lane.modules.map((m, i) => {
                const on = i === mod;
                const Icon = m.icon;
                return (
                  <button key={m.label} type="button" aria-pressed={on} onClick={() => { setMod(i); setAuto(false); }}
                    className={`relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-300 sm:text-[13px] ${on
                      ? "border-[var(--lane)] bg-[var(--lane)] text-white" : "border-line bg-panel hover:border-[var(--lane)]/60"}`}>
                    <Icon size={14} /> {m.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-center text-xs text-muted">
              {auto ? (paused ? "Dijeda. Klik penanda atau modul untuk memilih." : "Berputar otomatis. Arahkan kursor untuk menjeda.") : "Klik penanda pada ilustrasi atau modul di atas."}
            </p>
          </div>

          {/* Penjelasan */}
          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-sm font-medium text-[var(--lane)]">{lane.title}</p>
            <p className="mt-2 text-lg leading-relaxed">{lane.summary}</p>
            <div key={cur.label} className="slide-in relative mt-6 overflow-hidden rounded-2xl bg-fg/[0.04] p-5">
              <h3 className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--lane)] text-white"><cur.icon size={16} /></span>
                {cur.label}
                <span className="ml-auto text-xs font-medium tabular-nums text-muted">{mod + 1}/{lane.modules.length}</span>
              </h3>
              <p className="mt-2.5 leading-relaxed text-muted">{cur.text}</p>
              {motion && auto && (
                <span className="auto-bar absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[var(--lane)]"
                  style={{ animationDuration: `${AUTO_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                  onAnimationEnd={next} aria-hidden />
              )}
            </div>
            <a href={waLink(`Halo FDS Network, saya ingin konsultasi ${lane.title}: ${cur.label}.`)}
              className="group/cta mt-auto inline-flex items-center justify-center gap-2 self-start rounded-full bg-fg px-5 py-3 text-sm font-semibold text-bg transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_var(--lane)] max-lg:mt-6">
              <FaWhatsapp size={17} className="transition-transform group-hover/cta:-rotate-12 group-hover/cta:scale-110" /> Tanya soal {cur.label}
            </a>
          </div>
        </div>

        {lane.id === "si" && (
          <div className="marquee border-t border-line py-4" aria-label="Merek perangkat yang kami tangani">
            <div className="marquee-track flex w-max gap-3">
              {[...brands, ...brands].map((b, i) => (
                <span key={i} aria-hidden={i >= brands.length} className="whitespace-nowrap rounded-full border border-line px-4 py-1.5 text-sm font-semibold text-muted">{b}</span>
              ))}
            </div>
          </div>
        )}

        {/* Tahapan */}
        <div className="border-t border-line p-6 sm:p-8">
          <h3 className="text-sm font-semibold text-muted">{lane.stepsTitle}</h3>
          <ol className={`relative mt-5 grid gap-5 ${lane.steps.length === 5 ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
            <span className="absolute bottom-2 left-[15px] top-2 w-px bg-line md:bottom-auto md:left-4 md:right-4 md:top-[15px] md:h-px md:w-auto" aria-hidden />
            <span className="step-line absolute bottom-2 left-[15px] top-2 w-px origin-top bg-[var(--lane)] md:bottom-auto md:left-4 md:right-4 md:top-[15px] md:h-px md:w-auto md:origin-left" aria-hidden />
            {lane.steps.map((s, i) => (
              <li key={s.t} className="step-in group/step relative flex gap-4 md:block" style={{ animationDelay: `${150 + i * 110}ms` }}>
                <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-[var(--lane)] bg-panel text-sm font-bold transition-all duration-300 group-hover/step:scale-110 group-hover/step:bg-[var(--lane)] group-hover/step:text-white">
                  {i + 1}
                </span>
                <div className="md:mt-3">
                  <h4 className="font-semibold">{s.t}</h4>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
