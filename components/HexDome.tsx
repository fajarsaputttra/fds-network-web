// Kubah heksagon bergaya logo FDS. Murni SVG, tanpa library.
export default function HexDome() {
  const R = 230;
  const step = 21;
  const dx = step * Math.sqrt(3);
  const dy = step * 1.5;
  const cells: { d: string; fill: string; delay: number }[] = [];
  let i = 0;

  for (let row = -12; row <= 12; row++) {
    for (let col = -12; col <= 12; col++) {
      const x = col * dx + (Math.abs(row) % 2 ? dx / 2 : 0);
      const y = row * dy;
      const dist = Math.hypot(x, y);
      if (dist > R) continue;
      const k = Math.sqrt(1 - (dist / R) ** 2);
      const r = step * 0.9 * (0.3 + 0.7 * k);
      const pts = Array.from({ length: 6 }, (_, n) => {
        const a = (Math.PI / 180) * (60 * n - 30);
        return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
      });
      i++;
      cells.push({
        d: `M${pts.join("L")}Z`,
        fill: (i * 37) % 11 > 3 ? "var(--blue)" : "var(--sky)",
        delay: Math.round(dist * 4 + ((i * 13) % 7) * 20),
      });
    }
  }

  return (
    <svg viewBox="-240 -240 480 480" role="img" aria-label="Ilustrasi kubah heksagon jaringan" className="h-auto w-full">
      {cells.map((c, n) => (
        <path key={n} d={c.d} fill={c.fill} className="hex" style={{ animationDelay: `${c.delay}ms` }} />
      ))}
    </svg>
  );
}
