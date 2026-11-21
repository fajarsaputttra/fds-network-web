import { Server, Network, Cctv, Phone, Cpu, GraduationCap, MessageCircle, ChevronDown } from "lucide-react";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import Header from "@/components/Header";
import Globe from "@/components/Globe";
import Contact from "@/components/Contact";
import { site, waLink } from "@/lib/site";
import ScrollLink from "@/components/ScrollLink";

const services = [
  { icon: Server, title: "Managed service provider", text: "Pemantauan, perawatan, dan dukungan teknis jaringan secara berkala." },
  { icon: Network, title: "Instalasi jaringan lokal", text: "LAN, kabel terstruktur, dan WiFi yang menjangkau seluruh ruangan." },
  { icon: Cctv, title: "CCTV", text: "Perencanaan, pemasangan, dan pengaturan pantau dari ponsel." },
  { icon: Phone, title: "Telepon", text: "Instalasi telepon kantor dan sistem PABX." },
  { icon: Cpu, title: "IT solutions", text: "Router, server, dan perangkat kantor sesuai kebutuhan bisnis." },
  { icon: GraduationCap, title: "Course dan sharing knowledge", text: "Pelatihan jaringan dan berbagi ilmu lewat konten." },
];
const problems = [
  { q: "Internet sering putus", a: "Perangkat dan jalur dipantau, gangguan ditangani lebih cepat." },
  { q: "Jaringan lambat saat banyak pengguna", a: "Kapasitas dan pembagian bandwidth diatur sesuai jumlah pengguna." },
  { q: "Kabel berantakan dan tidak terstruktur", a: "Instalasi rapi, berlabel, dan mudah dirawat." },
  { q: "WiFi tidak menjangkau seluruh ruangan", a: "Titik access point dihitung dari hasil survei lokasi." },
];
const steps = [
  { t: "Konsultasi", d: "Ceritakan kebutuhan dan kendala jaringan Anda." },
  { t: "Survei lokasi", d: "Kami cek ruangan, jalur kabel, dan perangkat yang ada." },
  { t: "Instalasi dan konfigurasi", d: "Pemasangan, pengaturan, dan pengujian sampai stabil." },
  { t: "Perawatan", d: "Pemantauan dan dukungan teknis setelah instalasi." },
];
const sec = "mx-auto max-w-6xl scroll-mt-14 px-4 py-12 sm:px-6 md:py-20";
const h2 = "font-display text-2xl font-semibold tracking-tight sm:text-3xl";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-bg relative overflow-hidden">
          <div className="grid-bg absolute inset-0" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl grid-cols-2 items-center gap-x-2 gap-y-5 px-4 py-8 sm:gap-x-6 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-y-0 md:py-16">
            <div className="col-start-1 row-start-1 min-w-0 md:self-end">
              <h1 className="font-display text-[clamp(1.45rem,6.6vw,3rem)] font-bold leading-[1.1] tracking-tight lg:text-6xl">
                Your best IT solution
              </h1>
              <p className="mt-3 text-[clamp(0.72rem,2.9vw,1.05rem)] leading-relaxed text-muted sm:mt-4 md:max-w-md md:text-lg">
                {site.fullName} membantu kantor, toko, SOHO, dan usaha rumahan memiliki jaringan yang stabil, CCTV yang andal, dan sistem IT yang tertata.
              </p>
            </div>

            <div className="col-span-2 row-start-2 min-w-0 md:col-span-1 md:col-start-1 md:mt-6 md:self-start">
              <div className="flex gap-2 sm:gap-3">
                <a href={waLink()} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-medium text-white shadow-[0_0_24px_rgb(var(--rgb-brand)/0.4)] hover:opacity-90 sm:flex-none sm:px-5 sm:text-base">
                  <MessageCircle size={16} /> Konsultasi<span className="hidden sm:inline"> via WhatsApp</span>
                </a>
                <ScrollLink href="#layanan" className="flex-1 rounded-full border border-line px-4 py-3 text-center text-sm font-medium hover:border-accent hover:text-accent sm:flex-none sm:px-5 sm:text-base">
                  Lihat layanan
                </ScrollLink>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5 text-xs text-muted sm:mt-6 sm:gap-2 sm:text-sm">
                {["Kantor", "SOHO", "Toko dan retail", "Usaha rumahan"].map((t) => (
                  <li key={t} className="glass rounded-full px-2.5 py-1 sm:px-3">{t}</li>
                ))}
              </ul>
            </div>

            <div className="col-start-2 row-start-1 -mr-3 min-w-0 sm:mr-0 md:row-span-2 md:self-center">
              <Globe />
              <p className="-mt-1 text-center text-[10px] text-muted sm:text-xs">Connecting your business to the world</p>
            </div>
          </div>
        </section>

        <section id="layanan" className={sec}>
          <h2 className={h2}>Layanan</h2>
          <p className="mt-2 max-w-lg text-muted">Dari instalasi sampai perawatan, semuanya dari satu tim.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <li key={title} className="glass glow flex gap-3 rounded-2xl p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><Icon size={20} /></span>
                <div>
                  <h3 className="font-semibold leading-snug">{title}</h3>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="solusi" className="scroll-mt-14 border-y border-line bg-brand/5">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:py-20">
            <div>
              <h2 className={h2}>Internet kantor tidak merata ke seluruh ruangan?</h2>
              <p className="mt-2 text-muted">Ketuk masalah yang Anda alami untuk melihat solusinya.</p>
            </div>
            <div className="grid gap-2">
              {problems.map((p) => (
                <details key={p.q} className="glass group rounded-2xl px-4 py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium">
                    {p.q}
                    <ChevronDown size={18} className="shrink-0 text-accent transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-2 text-sm text-muted">{p.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="proses" className={sec}>
          <h2 className={h2}>Cara kerja</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="border-l-2 border-brand pl-4 md:border-l-0 md:border-t-2 md:pl-0 md:pt-4">
                <span className="font-display text-sm font-semibold text-accent">{i + 1}</span>
                <h3 className="mt-1 font-semibold">{s.t}</h3>
                <p className="mt-1 text-sm text-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="kontak" className="scroll-mt-14 border-t border-line bg-brand/5">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
            <h2 className={h2}>Ceritakan kebutuhan jaringan Anda</h2>
            <p className="mb-8 mt-2 max-w-md text-muted">Pilih layanan, isi nama, lalu kirim lewat WhatsApp. Konsultasi awal gratis.</p>
            <Contact />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-muted sm:px-6">
          <p>© {new Date().getFullYear()} {site.fullName}</p>
          <div className="flex gap-4 text-lg">
            <a aria-label="WhatsApp" href={waLink()} className="hover:text-accent"><FaWhatsapp /></a>
            <a aria-label="Instagram" href={`https://instagram.com/${site.instagram}`} className="hover:text-accent"><FaInstagram /></a>
            <a aria-label="TikTok" href={`https://tiktok.com/@${site.tiktok}`} className="hover:text-accent"><FaTiktok /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
