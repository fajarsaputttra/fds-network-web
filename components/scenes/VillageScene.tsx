"use client";
import { L, FG, PANEL, type SceneProps } from "./kit";

// Desa dari samping. Modul: 0 Website desa, 1 Surat online, 2 WiFi publik, 3 CCTV desa, 4 Lampu jalan pintar, 5 Sensor banjir
const houses = [{ x: 22, w: 58 }, { x: 92, w: 52 }, { x: 372, w: 50 }];
const lamps = [52, 142, 232, 316];

export default function VillageScene({ active, motion }: SceneProps) {
  const night = active === 4;
  const a = (i: number) => active === i;

  return (
    <svg viewBox="0 0 500 400" className="h-full w-full overflow-hidden rounded-2xl" aria-hidden>
      <defs>
        <radialGradient id="v-lamp" cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor="#ffd36b" stopOpacity=".75" /><stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
        </radialGradient>
        <clipPath id="v-clip"><rect width="500" height="400" rx="16" /></clipPath>
      </defs>
      <g clipPath="url(#v-clip)">
        {/* Langit, matahari/bulan, bintang */}
        <rect width="500" height="300" style={{ fill: night ? "#0b1446" : "color-mix(in srgb, var(--lane) 12%, rgb(var(--rgb-bg)))", transition: "fill .8s" }} />
        <circle cx="70" cy="62" r="18" style={{ fill: night ? "#e6ecf8" : "#ffc94d", transition: "fill .8s" }} />
        {night && <circle cx="78" cy="56" r="15" fill="#0b1446" />}
        {night && [[150, 40], [220, 70], [300, 30], [380, 55], [120, 100], [260, 110], [420, 95]].map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r="1.4" fill="#fff" className={motion ? "twinkle" : ""} style={{ animationDelay: `${k * 0.3}s` }} />
        ))}
        {/* Bukit */}
        <path d="M0,250 Q90,185 190,232 T380,214 T500,226 L500,300 L0,300 Z" style={{ fill: night ? "#141f5a" : FG(0.07), transition: "fill .8s" }} />
        {/* Tanah dan sawah */}
        <rect y="290" width="500" height="110" style={{ fill: night ? "#10301f" : "color-mix(in srgb, #1f9a4b 18%, rgb(var(--rgb-bg)))", transition: "fill .8s" }} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="0" y1={352 + i * 10} x2="150" y2={352 + i * 10} style={{ stroke: "#1f9a4b", strokeOpacity: 0.28, strokeWidth: 3, strokeDasharray: "4 5" }} />)}

        {/* Jalan desa */}
        <rect y="314" width="370" height="20" style={{ fill: night ? "#1b2550" : FG(0.14), transition: "fill .8s" }} />
        <line x1="0" y1="324" x2="370" y2="324" style={{ stroke: "#fff", strokeOpacity: 0.6, strokeWidth: 1.5, strokeDasharray: "10 10" }} />

        {/* Sungai + air naik saat sensor banjir dipilih */}
        <g style={{ transform: a(5) ? "translateY(-30px)" : "none", transition: "transform 1.2s cubic-bezier(.4,0,.2,1)" }}>
          <path d="M338,420 Q356,352 420,342 T520,330 L520,420 Z" style={{ fill: "#3b82f6", opacity: night ? 0.45 : 0.4 }} className={motion ? "wave" : ""} />
        </g>
        {/* Sensor ketinggian air */}
        <g>
          <rect x="438" y="300" width="4" height="70" rx="1" style={{ fill: FG(0.5) }} />
          {[0, 1, 2, 3].map((i) => <line key={i} x1="442" y1={318 + i * 12} x2="448" y2={318 + i * 12} style={{ stroke: FG(0.5), strokeWidth: 1.5 }} />)}
          <rect x="428" y="286" width="24" height="16" rx="3" style={{ fill: a(5) ? L : PANEL, stroke: FG(0.4), strokeWidth: 1.2, transition: "fill .3s" }} />
          <line x1="447" y1="286" x2="452" y2="274" style={{ stroke: FG(0.5), strokeWidth: 1.5 }} />
          <circle cx="452" cy="273" r="2.5" style={{ fill: a(5) ? "#ff6b3d" : FG(0.4) }} className={a(5) && motion ? "blink" : ""} />
          {a(5) && motion && <circle cx="452" cy="273" r="22" fill="none" className="ripple-sm" style={{ stroke: "#ff6b3d", strokeWidth: 1.5 }} />}
          {a(5) && (
            <g className="pop">
              <rect x="374" y="194" width="72" height="26" rx="8" style={{ fill: PANEL, stroke: "#ff6b3d", strokeWidth: 1.5 }} />
              <text x="410" y="211" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ff6b3d">Siaga air</text>
            </g>
          )}
        </g>

        {/* Menara WiFi */}
        <g>
          {a(2) && motion && [0, 1, 2].map((d) => (
            <circle key={d} cx="466" cy="128" r="170" fill="none" className="ripple" style={{ stroke: L, strokeWidth: 2, animationDelay: `${d * 0.8}s` }} />
          ))}
          {a(2) && <circle cx="466" cy="128" r="150" style={{ fill: L, opacity: 0.07 }} />}
          <path d="M452,290 L466,128 L480,290 M456,250 L476,250 M459,210 L473,210 M462,170 L470,170 M456,250 L473,210 M459,210 L470,170"
            fill="none" style={{ stroke: a(2) ? L : FG(0.55), strokeWidth: 2, transition: "stroke .3s" }} />
          <rect x="460" y="118" width="12" height="14" rx="2" style={{ fill: a(2) ? L : FG(0.6) }} />
        </g>

        {/* Rumah warga */}
        {houses.map((h, k) => (
          <g key={k}>
            <rect x={h.x} y="256" width={h.w} height="36" style={{ fill: PANEL, stroke: FG(0.3), strokeWidth: 1.2 }} />
            <path d={`M${h.x - 6},258 L${h.x + h.w / 2},230 L${h.x + h.w + 6},258 Z`} style={{ fill: k === 1 ? "#c2410c" : "#b45309", opacity: night ? 0.7 : 0.85 }} />
            <rect x={h.x + 8} y="266" width="13" height="11" rx="1" style={{ fill: night ? "#ffd36b" : FG(0.16), transition: "fill .8s" }} />
            <rect x={h.x + h.w - 21} y="266" width="13" height="11" rx="1" style={{ fill: night ? "#ffd36b" : FG(0.16), transition: "fill .8s" }} />
          </g>
        ))}
        <circle cx="160" cy="262" r="15" style={{ fill: "#1f9a4b", opacity: 0.55 }} />
        <rect x="158" y="272" width="4" height="20" style={{ fill: "#7a4a26" }} />

        {/* Balai desa dengan bendera */}
        <g>
          <rect x="176" y="232" width="124" height="60" style={{ fill: PANEL, stroke: a(0) || a(1) ? L : FG(0.35), strokeWidth: 1.5, transition: "stroke .3s" }} />
          <path d="M166,234 L238,194 L310,234 Z" style={{ fill: night ? "#334155" : "#475569" }} />
          {[188, 212, 264, 288].map((x) => <rect key={x} x={x - 3} y="244" width="6" height="48" style={{ fill: FG(0.14) }} />)}
          <rect x="226" y="258" width="24" height="34" rx="2" style={{ fill: FG(0.22) }} />
          <rect x="206" y="237" width="64" height="13" rx="2" style={{ fill: a(0) ? L : FG(0.75), transition: "fill .3s" }} />
          <text x="238" y="247" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">BALAI DESA</text>
          <line x1="320" y1="170" x2="320" y2="292" style={{ stroke: FG(0.5), strokeWidth: 2 }} />
          <g className={motion ? "flag" : ""} style={{ transformOrigin: "320px 176px", transformBox: "view-box" }}>
            <rect x="321" y="172" width="26" height="8" fill="#e11d48" />
            <rect x="321" y="180" width="26" height="8" fill="#fff" stroke="#e5e7eb" strokeWidth=".5" />
          </g>
        </g>

        {/* CCTV desa */}
        <g>
          {a(3) && <path d="M352,232 L262,320 L330,334 Z" style={{ fill: L, opacity: 0.2 }} className={motion ? "beam" : ""} />}
          <rect x="350" y="230" width="4" height="62" style={{ fill: FG(0.55) }} />
          <rect x="337" y="224" width="22" height="11" rx="5" style={{ fill: a(3) ? L : FG(0.7), transition: "fill .3s" }} />
          <circle cx="341" cy="229.5" r="2.5" style={{ fill: a(3) ? "#ff6b3d" : PANEL }} className={a(3) && motion ? "blink" : ""} />
        </g>

        {/* Surat online: dokumen terbang dari rumah ke balai */}
        {a(1) && (
          <g>
            <path id="v-surat-1" d="M50,232 Q130,140 222,214" fill="none" style={{ stroke: L, strokeWidth: 1.8, strokeDasharray: "4 5" }} className={motion ? "flow" : ""} />
            <path id="v-surat-2" d="M396,232 Q330,150 256,214" fill="none" style={{ stroke: L, strokeWidth: 1.8, strokeDasharray: "4 5" }} className={motion ? "flow" : ""} />
            {motion && ["v-surat-1", "v-surat-2"].map((id, k) => (
              <g key={id}>
                <rect x="-7" y="-9" width="14" height="18" rx="2" style={{ fill: PANEL, stroke: L, strokeWidth: 1.5 }} />
                <line x1="-4" y1="-4" x2="4" y2="-4" style={{ stroke: L, strokeWidth: 1.2 }} />
                <line x1="-4" y1="0" x2="4" y2="0" style={{ stroke: L, strokeWidth: 1.2 }} />
                <animateMotion dur="2.4s" begin={`-${k * 1.2}s`} repeatCount="indefinite"><mpath href={`#${id}`} /></animateMotion>
              </g>
            ))}
          </g>
        )}

        {/* Website desa: jendela browser melayang */}
        {a(0) && (
          <g className="pop" style={{ transformOrigin: "238px 140px", transformBox: "view-box" }}>
            <rect x="168" y="92" width="140" height="92" rx="9" style={{ fill: PANEL, stroke: L, strokeWidth: 1.8, filter: "drop-shadow(0 10px 16px rgb(0 0 0 / .15))" }} />
            {[0, 1, 2].map((i) => <circle key={i} cx={178 + i * 7} cy="101" r="2" style={{ fill: FG(0.3) }} />)}
            <rect x="176" y="110" width="124" height="22" rx="4" style={{ fill: L, opacity: 0.85 }} />
            <text x="184" y="125" fontSize="9" fontWeight="700" fill="#fff">Beranda desa</text>
            {[0, 1, 2].map((i) => <rect key={i} x={176 + i * 42} y="138" width="38" height="24" rx="3" style={{ fill: FG(0.08) }} />)}
            <rect x="176" y="168" width="80" height="5" rx="2" style={{ fill: FG(0.14) }} />
            <path d="M238,184 L238,196" style={{ stroke: L, strokeWidth: 1.5, strokeDasharray: "2 3" }} />
          </g>
        )}

        {/* Malam: lapisan gelap, lalu cahaya lampu di atasnya */}
        <rect width="500" height="400" style={{ fill: "#050a30", opacity: night ? 0.25 : 0, transition: "opacity .8s", pointerEvents: "none" }} />
        {lamps.map((x, k) => (
          <g key={x}>
            {night && <ellipse cx={x + 12} cy="350" rx="38" ry="26" fill="url(#v-lamp)" className={motion ? "lamp-on" : ""} style={{ animationDelay: `${k * 0.18}s` }} />}
            <rect x={x - 1.5} y="336" width="3" height="40" style={{ fill: FG(0.55) }} />
            <path d={`M${x},338 Q${x},328 ${x + 12},328`} fill="none" style={{ stroke: FG(0.55), strokeWidth: 3 }} />
            <rect x={x + 8} y="326" width="10" height="5" rx="2" style={{ fill: night ? "#ffd36b" : FG(0.4), transition: "fill .5s", transitionDelay: `${k * 0.18}s` }} />
          </g>
        ))}
      </g>
    </svg>
  );
}
