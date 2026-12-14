"use client";
import { L, FG, PANEL, type SceneProps } from "./kit";

// Rak perangkat dan endpoint. Modul: 0 Jaringan inti, 1 WiFi enterprise, 2 Server & storage, 3 Keamanan, 4 Telepon IP, 5 Akses & absensi
const DEV = "rgb(var(--rgb-dev))";
const devices = [
  { y: 100, h: 26, name: "Router", m: [0], ports: 4 },
  { y: 132, h: 26, name: "Firewall", m: [0, 3], ports: 2 },
  { y: 164, h: 26, name: "Core switch", m: [0, 5], ports: 12 },
  { y: 196, h: 26, name: "PoE switch", m: [1, 3, 4], ports: 12 },
  { y: 228, h: 40, name: "Server", m: [2], ports: 0 },
  { y: 274, h: 26, name: "NAS", m: [2], ports: 0, bays: 4 },
  { y: 306, h: 26, name: "NVR", m: [3], ports: 0, bays: 2 },
  { y: 338, h: 22, name: "UPS", m: [], ports: 0 },
];
const links = [
  { m: 0, d: "M120,100 L120,62" },
  { m: 1, d: "M200,209 L232,209 L232,58 L460,58" },
  { m: 3, d: "M200,215 L242,215 L242,150 L470,150" },
  { m: 4, d: "M200,203 L252,203 L252,196 L410,196" },
  { m: 2, d: "M200,248 L262,248 L262,290 L292,290" },
  { m: 5, d: "M200,177 L272,177 L272,290 L455,290" },
];

export default function RackScene({ active, motion }: SceneProps) {
  const on = (m: number[]) => m.includes(active);
  const lbl = (x: number, y: number, t: string, m: number) => (
    <text x={x} y={y} textAnchor="middle" fontSize="10" fontWeight="600" style={{ fill: active === m ? L : FG(0.5), transition: "fill .3s" }}>{t}</text>
  );
  const ordered = [...links].sort((a, b) => Number(a.m === active) - Number(b.m === active));

  return (
    <svg viewBox="0 0 500 400" className="h-full w-full" aria-hidden>
      {/* Awan internet */}
      <g style={{ opacity: active === 0 ? 1 : 0.6, transition: "opacity .3s" }}>
        <path d="M92,58 a16,16 0 0 1 4,-31 a22,22 0 0 1 40,-4 a15,15 0 0 1 20,21 a12,12 0 0 1 -6,14 Z"
          style={{ fill: active === 0 ? "color-mix(in srgb, var(--lane) 18%, transparent)" : FG(0.06), stroke: active === 0 ? L : FG(0.3), strokeWidth: 1.5, transition: "all .3s" }} />
        <text x="122" y="47" textAnchor="middle" fontSize="10" fontWeight="700" style={{ fill: FG(0.6) }}>Internet</text>
      </g>

      {/* Kabel */}
      {ordered.map((l) => {
        const a = l.m === active;
        return (
          <g key={l.m}>
            <path id={`rk-${l.m}`} d={l.d} fill="none" strokeLinejoin="round"
              style={{ stroke: a ? L : FG(0.16), strokeWidth: a ? 3 : 2, transition: "stroke .3s" }} />
            {a && motion && [0, 0.6, 1.2].map((b) => (
              <circle key={b} r="3.2" style={{ fill: PANEL, stroke: L, strokeWidth: 2 }}>
                <animateMotion dur="1.8s" begin={`-${b}s`} repeatCount="indefinite"><mpath href={`#rk-${l.m}`} /></animateMotion>
              </circle>
            ))}
          </g>
        );
      })}

      {/* Rak 19 inci */}
      <rect x="32" y="86" width="176" height="290" rx="10" style={{ fill: FG(0.04), stroke: FG(0.3), strokeWidth: 1.5 }} />
      <rect x="40" y="92" width="6" height="278" rx="2" style={{ fill: FG(0.12) }} />
      <rect x="194" y="92" width="6" height="278" rx="2" style={{ fill: FG(0.12) }} />
      {devices.map((d) => {
        const a = on(d.m);
        return (
          <g key={d.name} style={{ filter: a ? "drop-shadow(0 0 8px var(--lane))" : "none", transition: "filter .3s" }}>
            <rect x="48" y={d.y} width="144" height={d.h} rx="4" style={{ fill: DEV, stroke: a ? L : "transparent", strokeWidth: 2, transition: "stroke .3s" }} />
            <circle cx="56" cy={d.y + d.h / 2} r="2" style={{ fill: a ? "#3ddc84" : "rgba(255,255,255,.25)" }} className={a && motion ? "blink-slow" : ""} />
            <text x="63" y={d.y + d.h / 2 + 3.5} fontSize="9.5" fontWeight="700" fill="#fff" opacity=".9">{d.name}</text>
            {Array.from({ length: d.ports }, (_, i) => (
              <rect key={i} x={124 + (i % 6) * 10} y={d.y + 5 + Math.floor(i / 6) * 9} width="7" height="6" rx="1"
                style={{ fill: a && i % 3 === 0 ? "#3ddc84" : "rgba(255,255,255,.18)" }} className={a && motion && i % 4 === 0 ? "blink" : ""} />
            ))}
            {d.bays && Array.from({ length: d.bays }, (_, i) => (
              <rect key={i} x={124 + i * 16} y={d.y + 6} width="13" height={d.h - 12} rx="1.5" style={{ fill: "rgba(255,255,255,.14)" }} />
            ))}
            {d.name === "Server" && [0, 1, 2].map((i) => <rect key={i} x="124" y={d.y + 7 + i * 9} width="58" height="5" rx="1" style={{ fill: "rgba(255,255,255,.14)" }} />)}
            {d.name === "UPS" && <rect x="150" y={d.y + 8} width="32" height="6" rx="3" style={{ fill: "#3ddc84", opacity: 0.7 }} />}
          </g>
        );
      })}

      {/* Access point plafon */}
      {[290, 375, 460].map((x, k) => (
        <g key={x}>
          {active === 1 && motion && [0, 1].map((d) => (
            <circle key={d} cx={x} cy="58" r="40" fill="none" className="ripple-sm" style={{ stroke: L, strokeWidth: 1.5, animationDelay: `${d * 0.9 + k * 0.3}s` }} />
          ))}
          <circle cx={x} cy="58" r="18" style={{ fill: PANEL, stroke: FG(0.25), strokeWidth: 1.5, filter: "drop-shadow(0 3px 4px rgb(0 0 0 / .12))" }} />
          <circle cx={x} cy="58" r="11" fill="none" style={{ stroke: active === 1 ? L : FG(0.2), strokeWidth: 2.5, transition: "stroke .3s" }} />
          {lbl(x, 92, "AP", 1)}
        </g>
      ))}

      {/* Kamera IP */}
      {[285, 470].map((x) => (
        <g key={x}>
          {active === 3 && <path d={`M${x},150 L${x - 26},200 L${x + 26},200 Z`} style={{ fill: L, opacity: 0.15 }} className={motion ? "beam" : ""} />}
          <rect x={x - 15} y="140" width="30" height="14" rx="7" style={{ fill: active === 3 ? L : FG(0.7), transition: "fill .3s" }} />
          <circle cx={x + 7} cy="147" r="3.5" style={{ fill: PANEL }} />
          {lbl(x, 172, "Kamera", 3)}
        </g>
      ))}

      {/* Telepon IP */}
      {[350, 410].map((x, k) => (
        <g key={x}>
          {active === 4 && motion && <circle cx={x} cy="196" r="24" fill="none" className="ripple-sm" style={{ stroke: L, strokeWidth: 1.5, animationDelay: `${k * 0.5}s` }} />}
          <rect x={x - 14} y="180" width="28" height="32" rx="5" style={{ fill: PANEL, stroke: active === 4 ? L : FG(0.35), strokeWidth: 2, transition: "stroke .3s" }} />
          <rect x={x - 9} y="185" width="18" height="8" rx="1.5" style={{ fill: active === 4 ? L : FG(0.2) }} />
          {[0, 1, 2].map((c) => [0, 1].map((r) => <circle key={`${c}${r}`} cx={x - 6 + c * 6} cy={199 + r * 6} r="1.6" style={{ fill: FG(0.35) }} />))}
          {lbl(x, 226, "Telepon IP", 4)}
        </g>
      ))}

      {/* Workstation */}
      <g>
        <rect x="272" y="276" width="40" height="26" rx="3" style={{ fill: PANEL, stroke: active === 2 ? L : FG(0.35), strokeWidth: 2, transition: "stroke .3s" }} />
        <rect x="276" y="280" width="32" height="18" rx="1.5" style={{ fill: active === 2 ? "color-mix(in srgb, var(--lane) 25%, transparent)" : FG(0.08) }} />
        <path d="M286,302 L298,302 L300,310 L284,310 Z" style={{ fill: FG(0.3) }} />
        {lbl(292, 326, "PC", 2)}
      </g>

      {/* Pintu dengan akses kartu */}
      <g>
        <rect x="356" y="262" width="34" height="50" rx="2" style={{ fill: FG(0.06), stroke: FG(0.35), strokeWidth: 1.5 }} />
        <rect x="358" y="264" width="30" height="46" rx="1"
          className={active === 5 && motion ? "door" : ""} style={{ fill: PANEL, stroke: active === 5 ? L : FG(0.3), strokeWidth: 1.5, transformOrigin: "358px 287px", transformBox: "view-box" }} />
        <rect x="394" y="276" width="10" height="16" rx="2" style={{ fill: active === 5 ? L : FG(0.4) }} />
        <circle cx="399" cy="281" r="1.6" style={{ fill: active === 5 ? "#3ddc84" : "#ff6b6b" }} />
        {lbl(378, 326, "Akses pintu", 5)}
      </g>

      {/* Mesin absensi sidik jari */}
      <g>
        <rect x="440" y="268" width="30" height="40" rx="6" style={{ fill: PANEL, stroke: active === 5 ? L : FG(0.35), strokeWidth: 2 }} />
        <rect x="445" y="273" width="20" height="10" rx="1.5" style={{ fill: active === 5 ? "color-mix(in srgb, var(--lane) 35%, transparent)" : FG(0.12) }} />
        {[3, 5.5, 8].map((r) => <path key={r} d={`M${455 - r},${298} a${r},${r} 0 0 1 ${2 * r},0`} fill="none" style={{ stroke: active === 5 ? L : FG(0.35), strokeWidth: 1.2 }} />)}
        {lbl(455, 326, "Absensi", 5)}
      </g>
    </svg>
  );
}
