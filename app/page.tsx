import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import Header from "@/components/Header";
import Globe from "@/components/Globe";
import Contact from "@/components/Contact";
import LaneExplorer from "@/components/LaneExplorer";
import SolusiExplorer from "@/components/SolusiExplorer";
import { site, waLink } from "@/lib/site";
import ScrollLink from "@/components/ScrollLink";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const h2 = "font-display text-[clamp(1.6rem,6.5vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.022em]";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* HERO: di HP judul, tombol, keterangan, dan globe muat dalam satu layar */}
        <section className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden md:block md:min-h-0">
          <div className={`${wrap} flex w-full flex-1 flex-col pt-6 md:grid md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-6 md:pb-16 md:pt-16`}>
            <div className="min-w-0">
              <h1 className="hero-title font-display text-[clamp(2.5rem,12vw,3.4rem)] font-extrabold leading-[0.95] tracking-[-0.03em] md:text-[clamp(3.5rem,6.5vw,5.75rem)]">
                Your best IT solution
              </h1>
              <p className="mt-4 max-w-[34rem] text-[0.95rem] leading-relaxed text-muted sm:text-[1.075rem] md:mt-6">
                {site.fullName} memasang, mengintegrasikan, dan merawat sistem IT untuk bisnis, instansi, dan desa.
                <span className="hidden sm:inline"> Dari jaringan kantor sampai smart village, satu tim dari survei sampai perawatan.</span>
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3 md:mt-8">
                <a href={waLink()} className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:px-6 sm:py-3.5 sm:text-base">
                  <FaWhatsapp size={18} /> <span className="sm:hidden">Konsultasi</span><span className="hidden sm:inline">Konsultasi via WhatsApp</span>
                </a>
                <ScrollLink href="#layanan" className="inline-flex items-center justify-center rounded-full border-2 border-fg/80 px-4 py-[10px] text-sm font-semibold hover:bg-fg hover:text-bg sm:px-6 sm:py-[12px] sm:text-base">
                  Lihat layanan
                </ScrollLink>
              </div>
              <p className="mt-4 flex items-start gap-2.5 text-xs leading-snug text-muted sm:text-sm md:mt-7 md:items-center">
                <span className="led mt-1 shrink-0 md:mt-0" aria-hidden /> Konsultasi awal gratis, area {site.address} dan sekitarnya.
              </p>
            </div>

            <figure className="grid flex-1 place-items-center py-2 md:block md:py-0">
              <div className="w-[min(88vw,36svh)] [@media(min-height:800px)]:w-[min(90vw,42svh)] md:w-full md:[@media(min-height:800px)]:w-full">
                <Globe />
              </div>
            </figure>
          </div>
        </section>

        {/* LAYANAN: tiga lini kerja sebagai tab, detail dan tahapan muncul di bawahnya */}
        <section id="layanan" className={`${wrap} relative scroll-mt-16 py-12 sm:py-16 md:py-24`}>
          <span id="desa" className="absolute top-0 scroll-mt-16" aria-hidden />
          <div className="mb-10 grid gap-4 md:grid-cols-[1fr_1.2fr] md:items-end">
            <h2 className={h2}>Tiga lini kerja</h2>
            <p className="max-w-md text-muted md:justify-self-end md:text-right">Pilih lini yang sesuai, lalu klik tiap modul pada diagram untuk melihat penjelasannya.</p>
          </div>
          <LaneExplorer />
        </section>

        {/* SOLUSI: pilih masalah, lihat perbandingan sebelum dan sesudah */}
        <section id="solusi" className="ink-block scroll-mt-16">
          <div className={`${wrap} py-12 sm:py-16 md:py-24`}>
            <div className="mb-10 grid gap-4 md:grid-cols-[1fr_1fr] md:items-end">
              <h2 className={h2}>Internet kantor tidak merata ke seluruh ruangan?</h2>
              <p className="max-w-md opacity-70 md:justify-self-end md:text-right">Pilih masalah yang paling mirip dengan kondisi Anda, lalu lihat bedanya sebelum dan sesudah ditangani.</p>
            </div>
            <SolusiExplorer />
          </div>
        </section>

        <section id="kontak" className="scroll-mt-16 border-t-2 border-fg/85 bg-panel">
          <div className={`${wrap} py-12 sm:py-16 md:py-24`}>
            <h2 className={h2}>Ceritakan kebutuhan jaringan Anda</h2>
            <p className="mb-10 mt-4 max-w-md text-muted">Pilih layanan, isi nama, lalu kirim lewat WhatsApp. Pesan langsung terbuka di WhatsApp Anda.</p>
            <Contact />
          </div>
        </section>
      </main>

      <footer className="ink-block">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-7 text-sm`}>
          <p className="opacity-75">© {new Date().getFullYear()} {site.fullName}, {site.address}</p>
          <div className="flex gap-5 text-lg">
            <a aria-label="WhatsApp" href={waLink()} className="opacity-75 hover:text-signal hover:opacity-100"><FaWhatsapp /></a>
            <a aria-label="Instagram" href={`https://instagram.com/${site.instagram}`} className="opacity-75 hover:text-signal hover:opacity-100"><FaInstagram /></a>
            <a aria-label="TikTok" href={`https://tiktok.com/@${site.tiktok}`} className="opacity-75 hover:text-signal hover:opacity-100"><FaTiktok /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
