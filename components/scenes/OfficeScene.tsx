"use client";
import { L, FG, PANEL, BG, type SceneProps } from "./kit";

// Denah kantor dari atas. Modul: 0 WiFi, 1 CCTV, 2 Telepon, 3 Managed service, 4 Pelatihan
const desks = [[50, 70], [140, 70], [230, 70], [50, 165], [140, 165], [230, 165]];
const aps = [[165, 135], [250, 318], [395, 52]];

export default function OfficeScene({ active, motion }: SceneProps) {
  const on = (i: number) => active === i;
  const wall = { stroke: FG(0.55), strokeWidth: 3, fill: "none", strokeLinecap: "round" as const };
  const furn = { fill: FG(0.07), stroke: FG(0.22), strokeWidth: 1 };

  return (
    <svg viewBox="0 0 500 400" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="o-cone" cx="0" cy="0" r="1">
          <stop offset="0" stopColor="var(--lane)" stopOpacity=".55" /><stop offset="1" stopColor="var(--lane)" stopOpacity="0" />
        </radialGradient>
        <clipPath id="o-clip"><rect x="20" y="20" width="460" height="360" rx="18" /></clipPath>
      </defs>

      {/* Lantai */}
      <rect x="20" y="20" width="460" height="360" rx="18" style={{ fill: PANEL }} />
      <g clipPath="url(#o-clip)">
        {/* Ubin halus di area kerja */}
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={20 + i * 24} y1="20" x2={20 + i * 24} y2="260" style={{ stroke: FG(0.035) }} />)}

        {/* WiFi: gelombang jangkauan */}
        {on(0) && aps.map(([x, y], k) => [0, 1, 2].map((d) => (
          <circle key={`${k}-${d}`} cx={x} cy={y} r="130" fill="none" className={motion ? "ripple" : ""}
            style={{ stroke: L, strokeWidth: 2, opacity: motion ? undefined : 0.25, animationDelay: `${d * 0.8 + k * 0.3}s` }} />
        )))}
        {on(0) && aps.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="90" style={{ fill: L, opacity: 0.07 }} />)}

        {/* CCTV: sorot kamera */}
        {[{ x: 34, y: 34, a: 45 }, { x: 466, y: 366, a: 215 }, { x: 34, y: 366, a: -40 }].map((c, k) => (
          <g key={k} style={{ transformOrigin: `${c.x}px ${c.y}px`, transformBox: "view-box", opacity: on(1) ? 1 : 0.0, transition: "opacity .4s" }}>
            <g className={motion && on(1) ? "sweep" : ""} style={{ transformOrigin: `${c.x}px ${c.y}px`, transformBox: "view-box", animationDelay: `${k * 0.7}s` }}>
              <path d={`M${c.x},${c.y} L${c.x + 190 * Math.cos(((c.a - 22) * Math.PI) / 180)},${c.y + 190 * Math.sin(((c.a - 22) * Math.PI) / 180)} A190,190 0 0 1 ${c.x + 190 * Math.cos(((c.a + 22) * Math.PI) / 180)},${c.y + 190 * Math.sin(((c.a + 22) * Math.PI) / 180)} Z`}
                fill="url(#o-cone)" />
            </g>
          </g>
        ))}
      </g>

      {/* Meja kerja, kursi, telepon */}
      {desks.map(([x, y], k) => (
        <g key={k}>
          <rect x={x} y={y} width="62" height="30" rx="5" style={furn} />
          <rect x={x + 18} y={y + 6} width="26" height="12" rx="2" style={{ fill: FG(0.18) }} />
          <circle cx={x + 31} cy={y + 44} r="9" style={{ fill: FG(0.08), stroke: FG(0.2) }} />
          {/* telepon meja */}
          <rect x={x + 49} y={y + 7} width="9" height="15" rx="2" style={{ fill: on(2) ? L : FG(0.3), transition: "fill .3s" }} />
          {on(2) && motion && <circle cx={x + 53} cy={y + 14} r="14" fill="none" className="ripple-sm" style={{ stroke: L, strokeWidth: 1.5, animationDelay: `${k * 0.35}s` }} />}
        </g>
      ))}

      {/* Ruang rapat: meja oval, kursi, layar */}
      <g>
        <ellipse cx="395" cy="100" rx="52" ry="26" style={{ ...furn, fill: on(4) ? "color-mix(in srgb, var(--lane) 14%, transparent)" : FG(0.07), stroke: on(4) ? L : FG(0.22), transition: "all .3s" }} />
        {[-36, -12, 12, 36].map((dx) => [62, 138].map((cy) => (
          <circle key={`${dx}-${cy}`} cx={395 + dx} cy={cy} r="7" style={{ fill: on(4) ? L : FG(0.1), opacity: on(4) ? 0.85 : 1, transition: "all .3s" }} />
        )))}
        <rect x="355" y="27" width="80" height="6" rx="3" style={{ fill: on(4) ? L : FG(0.35), transition: "fill .3s" }} />
        {on(4) && <path d="M355,33 L330,95 L460,95 L435,33 Z" style={{ fill: L, opacity: 0.12 }} className={motion ? "beam" : ""} />}
      </g>

      {/* Ruang server: rak + PABX */}
      <g>
        <rect x="415" y="185" width="44" height="64" rx="5" style={{ fill: FG(0.85), stroke: on(3) ? L : "none", strokeWidth: 2.5 }} />
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            <rect x="421" y={192 + r * 11} width="32" height="7" rx="1.5" style={{ fill: BG, opacity: 0.12 }} />
            {[0, 1, 2].map((c) => (
              <circle key={c} cx={425 + c * 5} cy={195.5 + r * 11} r="1.4"
                style={{ fill: c === 2 && (on(3) || on(0)) ? "#ffb02e" : "#3ddc84" }} className={c === 2 && motion && (on(3) || on(0)) ? "blink" : ""} />
            ))}
          </g>
        ))}
        <rect x="330" y="196" width="46" height="26" rx="4" style={{ fill: on(2) ? L : FG(0.2), transition: "fill .3s" }} />
        <text x="353" y="213" textAnchor="middle" fontSize="9" fontWeight="700" style={{ fill: on(2) ? "#fff" : FG(0.6) }}>PABX</text>
        {/* monitoring: detak */}
        {on(3) && (
          <path d="M322,240 L350,240 L357,226 L366,252 L374,232 L380,240 L408,240" fill="none" pathLength={1}
            className={motion ? "heartbeat" : ""} style={{ stroke: L, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: 1 }} />
        )}
      </g>

      {/* Lobi: meja resepsionis, sofa, tanaman */}
      <path d="M70,300 Q140,280 210,300 L210,318 Q140,298 70,318 Z" style={furn} />
      <rect x="133" y="292" width="9" height="14" rx="2" style={{ fill: on(2) ? L : FG(0.3), transition: "fill .3s" }} />
      <rect x="360" y="318" width="90" height="28" rx="10" style={furn} />
      <circle cx="58" cy="350" r="12" style={{ fill: "color-mix(in srgb, #1f9a4b 35%, transparent)" }} />

      {/* Kabel jaringan dari rak ke AP */}
      {on(0) && (
        <g fill="none" style={{ stroke: L, strokeWidth: 2, strokeDasharray: "6 6" }} className={motion ? "flow" : ""}>
          <path d="M415,215 L320,215 L320,135 L174,135" />
          <path d="M415,230 L330,230 L330,300 L250,300 L250,309" />
          <path d="M437,185 L437,52 L404,52" />
        </g>
      )}
      {/* Kabel telepon ke PABX */}
      {on(2) && (
        <g fill="none" style={{ stroke: L, strokeWidth: 1.6, strokeDasharray: "3 5" }} className={motion ? "flow" : ""}>
          <path d="M330,209 L300,209 L300,92 L282,92" /><path d="M330,215 L300,215 L300,180 L282,180" /><path d="M353,222 L353,296 L142,296" />
        </g>
      )}

      {/* Access point di plafon */}
      {aps.map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="10" style={{ fill: PANEL, stroke: on(0) ? L : FG(0.35), strokeWidth: 2.5, transition: "stroke .3s" }} />
          <circle cx={x} cy={y} r="3.5" style={{ fill: on(0) ? L : FG(0.35) }} />
        </g>
      ))}

      {/* Kamera CCTV */}
      {[[34, 34], [466, 366], [34, 366]].map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="8" style={{ fill: on(1) ? L : FG(0.7), transition: "fill .3s" }} />
          <circle cx={x} cy={y} r="3" style={{ fill: PANEL }} />
        </g>
      ))}

      {/* Dinding */}
      <rect x="20" y="20" width="460" height="360" rx="18" style={wall} />
      <path d="M310,20 L310,120 M310,150 L310,260 M310,170 L340,170 M370,170 L480,170 M20,260 L150,260 M190,260 L330,260 M370,260 L480,260 M220,380 L280,380" style={{ ...wall, stroke: FG(0.55) }} />
      <path d="M220,380 L280,380" style={{ stroke: PANEL, strokeWidth: 5 }} />

      {/* Label ruangan */}
      {[["Ruang kerja", 40, 248], ["Ruang rapat", 325, 160], ["Server", 325, 250], ["Lobi", 40, 372]].map(([t, x, y]) => (
        <text key={t as string} x={x as number} y={y as number} fontSize="10.5" fontWeight="600" style={{ fill: FG(0.42) }}>{t}</text>
      ))}
    </svg>
  );
}
