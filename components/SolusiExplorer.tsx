"use client";
import { useEffect, useState } from "react";
import { WifiOff, Gauge, Cable, Wifi, type LucideIcon } from "lucide-react";

// Masalah dan solusi. Tiap masalah punya animasi Sebelum/Sesudah sendiri.
const items: { q: string; bad: string; good: string; icon: LucideIcon }[] = [
  { q: "Internet sering putus", icon: WifiOff, bad: "Koneksi turun naik tanpa sebab yang jelas, pekerjaan berhenti tiap kali putus.", good: "Perangkat dan jalur dipantau, gangguan ditangani lebih cepat sehingga koneksi tetap stabil." },
  { q: "Jaringan lambat saat banyak pengguna", icon: Gauge, bad: "Satu perangkat menghabiskan bandwidth, pengguna lain hanya kebagian sisa.", good: "Kapasitas dan pembagian bandwidth diatur sesuai jumlah pengguna, semua kebagian rata." },
  { q: "Kabel berantakan dan tidak terstruktur", icon: Cable, bad: "Kabel saling silang, sulit dilacak saat ada yang rusak.", good: "Instalasi rapi mengikuti standar warna, berlabel, dan mudah dirawat." },
  { q: "WiFi tidak menjangkau seluruh ruangan", icon: Wifi, bad: "Satu access point di pojok, ruangan lain jadi titik mati.", good: "Titik access point dihitung dari hasil survei lokasi, seluruh ruangan terjangkau." },
];

const GOOD = "#3ddc84", BAD = "#ff6b6b";
const T568B = ["#f6f6f2", "#ef7d1a", "#f6f6f2", "#1f5fd1", "#f6f6f2", "#1f9a4b", "#f6f6f2", "#a0623a"];
const STRIPE = ["#ef7d1a", null, "#1f9a4b", null, "#1f5fd1", null, "#a0623a", null];

// Grafik koneksi: titik yang sama, hanya ketinggian berbeda, agar bisa berubah bentuk dengan halus
const graph = (after: boolean) => {
  const drops = [4, 5, 11, 15, 16];
  return "path('" + Array.from({ length: 19 }, (_, i) => {
    const y = after ? 70 + (i % 2 ? 3 : -3) : drops.includes(i) ? 200 : 70 + ((i * 37) % 30) - 15;
    return `${i ? "L" : "M"}${20 + i * 20},${y}`;
  }).join(" ") + "')";
};
const share = [[200, 30, 18, 12, 25, 10], [112, 112, 112, 112, 112, 112]];
// Kabel: susunan awal acak, lalu lurus sejajar
const order = [5, 2, 7, 0, 3, 6, 1, 4];
const wire = (i: number, after: boolean) => {
  const y1 = 40 + i * 22, y0 = after ? y1 : 40 + order[i] * 22;
  const c = after ? [140, y1, 250, y1] : [120 + ((i * 53) % 90), 230 - ((i * 71) % 200), 240 - ((i * 41) % 80), 20 + ((i * 97) % 200)];
  return `path('M40,${y0} C${c[0]},${c[1]} ${c[2]},${c[3]} 330,${y1}')`;
};

function Scene({ sel, after, motion }: { sel: number; after: boolean; motion: boolean }) {
  const ok = after ? GOOD : BAD;
  if (sel === 0) return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
      {[60, 110, 160, 210].map((y) => <line key={y} x1="20" x2="380" y1={y} y2={y} stroke="currentColor" strokeOpacity=".08" />)}
      <text x="20" y="40" fontSize="11" fill="currentColor" opacity=".5">Kualitas koneksi sepanjang hari</text>
      <path fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" style={{ d: graph(after), stroke: ok, transition: "d .9s cubic-bezier(.4,0,.2,1), stroke .5s" } as React.CSSProperties} />
      {!after && [100, 120, 240, 320, 340].map((x) => <g key={x} className="pop" style={{ transformOrigin: `${x}px 200px`, transformBox: "view-box" }}><circle cx={x} cy="200" r="8" fill={BAD} /><path d={`M${x - 3},197 l6,6 m0,-6 l-6,6`} stroke="#fff" strokeWidth="1.8" /></g>)}
      {after && motion && <circle r="5" fill={GOOD}><animateMotion dur="3s" repeatCount="indefinite" path="M20,70 L380,70" /></circle>}
    </svg>
  );
  if (sel === 1) return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
      <rect x="20" y="96" width="56" height="44" rx="8" fill="currentColor" fillOpacity=".12" />
      <text x="48" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">Router</text>
      {share[0].map((_, i) => {
        const y = 28 + i * 34, w = share[after ? 1 : 0][i];
        return (
          <g key={i}>
            <path d={`M76,118 C110,118 110,${y + 8} 140,${y + 8}`} fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.5" />
            <rect x="146" y={y} width="232" height="16" rx="8" fill="currentColor" fillOpacity=".07" />
            <rect x="146" y={y} height="16" rx="8"
              style={{ width: w, fill: !after && i === 0 ? BAD : after ? GOOD : "currentColor", fillOpacity: !after && i > 0 ? 0.35 : 1, transition: "width .9s cubic-bezier(.4,0,.2,1), fill .5s" }} />
            <circle cx="138" cy={y + 8} r="0" />
          </g>
        );
      })}
      <text x="378" y="232" textAnchor="end" fontSize="11" fill="currentColor" opacity=".55">{after ? "Bandwidth dibagi rata" : "Satu pengguna menyedot semua"}</text>
    </svg>
  );
  if (sel === 2) return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
      <rect x="326" y="26" width="56" height="188" rx="8" fill="currentColor" fillOpacity=".12" />
      {T568B.map((c, i) => (
        <g key={i}>
          <path fill="none" strokeWidth="5" strokeLinecap="round" style={{ d: wire(i, after), stroke: c, transition: `d 1s ${i * 50}ms cubic-bezier(.4,0,.2,1)` } as React.CSSProperties} />
          {STRIPE[i] && <path fill="none" strokeWidth="5" strokeDasharray="6 8" strokeLinecap="butt" style={{ d: wire(i, after), stroke: STRIPE[i]!, transition: `d 1s ${i * 50}ms cubic-bezier(.4,0,.2,1)` } as React.CSSProperties} />}
          <rect x="336" y={34 + i * 22} width="24" height="12" rx="2" fill="#000" fillOpacity=".45" />
          <circle cx="368" cy={40 + i * 22} r="3" fill={after ? GOOD : BAD} opacity={after || i % 3 === 0 ? 1 : 0.25} className={after && motion ? "blink-slow" : ""} style={{ animationDelay: `${i * 0.15}s` }} />
          {after && <text x="26" y={44 + i * 22} fontSize="10" fill="currentColor" opacity=".6" className="fade-in">{i + 1}</text>}
        </g>
      ))}
    </svg>
  );
  // sel === 3: denah dengan jangkauan WiFi
  const aps = after ? [[110, 80], [290, 80], [200, 175]] : [[70, 60], [70, 60], [70, 60]];
  return (
    <svg viewBox="0 0 400 240" className="h-full w-full" aria-hidden>
      <defs><pattern id="dead" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="8" fill={BAD} fillOpacity=".5" /></pattern></defs>
      {[[40, 25, 160, 95], [200, 25, 160, 95], [40, 120, 320, 95]].map(([x, y, w, h], k) => (
        <g key={k}>
          <rect x={x} y={y} width={w} height={h} rx="6" fill="currentColor" fillOpacity=".05" stroke="currentColor" strokeOpacity=".35" strokeWidth="2" />
          {k > 0 && <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} rx="5" fill="url(#dead)" style={{ opacity: after ? 0 : 1, transition: "opacity .8s" }} />}
        </g>
      ))}
      {aps.map(([x, y], k) => (
        <g key={k} style={{ transform: `translate(${x}px, ${y}px)`, opacity: after || k === 0 ? 1 : 0, transition: "transform 1s cubic-bezier(.4,0,.2,1), opacity .6s" }}>
          <circle r={after ? 100 : 120} fill={after ? GOOD : "#ffb02e"} fillOpacity=".13" style={{ transition: "r 1s" }} />
          {motion && <circle r="90" fill="none" stroke={after ? GOOD : "#ffb02e"} strokeWidth="1.5" className="ripple" style={{ animationDelay: `${k * 0.5}s` }} />}
          <circle r="9" fill="currentColor" /><circle r="3.5" fill={after ? GOOD : "#ffb02e"} />
        </g>
      ))}
      {!after && <text x="290" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill={BAD}>Titik mati</text>}
    </svg>
  );
}

export default function SolusiExplorer() {
  const [sel, setSel] = useState(0);
  const [after, setAfter] = useState(false);
  const [motion, setMotion] = useState(false);
  useEffect(() => setMotion(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  // Setelah memilih masalah, tampilkan "Sebelum" sebentar lalu otomatis berubah ke "Sesudah"
  useEffect(() => {
    setAfter(false);
    const t = setTimeout(() => setAfter(true), 1600);
    return () => clearTimeout(t);
  }, [sel]);
  const it = items[sel];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
      <div className="grid content-start gap-2" role="tablist" aria-label="Pilih masalah">
        {items.map((p, i) => {
          const on = i === sel;
          const Icon = p.icon;
          return (
            <button key={p.q} role="tab" aria-selected={on} onClick={() => setSel(i)}
              className={`group flex items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-all duration-300 ${on
                ? "border-signal bg-current/[0.06] shadow-[0_12px_30px_-16px_rgb(var(--rgb-signal))]" : "border-current/10 hover:border-current/30 hover:bg-current/[0.03]"}`}>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-all duration-300 ${on ? "bg-signal text-white" : "bg-current/10 group-hover:scale-110"}`}>
                <Icon size={19} />
              </span>
              <span className="text-[1.05rem] font-semibold leading-snug">{p.q}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col overflow-hidden rounded-3xl border border-current/10 bg-current/[0.04]">
        <div className="flex items-center justify-between gap-3 border-b border-current/10 px-5 py-3">
          <span className="text-sm font-semibold opacity-70">{it.q}</span>
          <div className="relative flex rounded-full bg-current/10 p-1 text-sm font-semibold" role="group" aria-label="Bandingkan">
            <span className="absolute inset-y-1 w-[calc(50%-4px)] rounded-full transition-all duration-500"
              style={{ left: after ? "50%" : "4px", background: after ? GOOD : BAD }} aria-hidden />
            <button type="button" aria-pressed={!after} onClick={() => setAfter(false)} className={`relative z-10 rounded-full px-3.5 py-1 transition-colors ${!after ? "text-white" : "opacity-70"}`}>Sebelum</button>
            <button type="button" aria-pressed={after} onClick={() => setAfter(true)} className={`relative z-10 rounded-full px-3.5 py-1 transition-colors ${after ? "text-[#05230f]" : "opacity-70"}`}>Sesudah</button>
          </div>
        </div>
        <div key={sel} className="lane-in aspect-[5/3] w-full px-3 pt-3">
          <Scene sel={sel} after={after} motion={motion} />
        </div>
        <div className="mt-auto flex gap-3 px-5 pb-5 pt-2">
          <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-500" style={{ background: after ? GOOD : BAD }} />
          <p key={`${sel}-${after}`} className="slide-in leading-relaxed opacity-85">{after ? it.good : it.bad}</p>
        </div>
      </div>
    </div>
  );
}
