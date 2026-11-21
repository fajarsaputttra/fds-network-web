"use client";
import { useEffect, useRef } from "react";
import { site } from "@/lib/site";

type V = [number, number, number];
const D = Math.PI / 180;
const ll = (lat: number, lon: number): V => {
  const p = lat * D, l = lon * D;
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
};
const norm = (v: V): V => { const m = Math.hypot(...v) || 1; return [v[0] / m, v[1] / m, v[2] / m]; };
const arcPt = (a: V, b: V, t: number): V => {
  const w = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const s = Math.sin(w) || 1, k1 = Math.sin((1 - t) * w) / s, k2 = Math.sin(t * w) / s;
  const p = norm([a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]);
  const h = 1 + 0.2 * Math.sin(Math.PI * t) * Math.min(1, w / 1.1);
  return [p[0] * h, p[1] * h, p[2] * h];
};

const HQ = ll(site.lat, site.lng);
const CITIES = ([[-6.2, 106.8], [1.35, 103.8], [35.7, 139.7], [-33.9, 151.2], [25.2, 55.3], [51.5, -0.1], [50.1, 8.7], [40.7, -74], [37.8, -122.4], [-23.5, -46.6], [19.1, 72.9], [-33.9, 18.4], [22.3, 114.2], [28.6, 77.2]] as [number, number][]).map(([a, b]) => ll(a, b));
const ARCS: [V, V][] = [...CITIES.map((c): [V, V] => [HQ, c]), [CITIES[5], CITIES[7]], [CITIES[7], CITIES[8]], [CITIES[2], CITIES[8]], [CITIES[4], CITIES[6]], [CITIES[9], CITIES[7]]];
const N = 700;
const DOTS: V[] = Array.from({ length: N }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.399963;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const RINGS = [{ tilt: 1.15, roll: 0.5, sp: 0.00032, sats: [0, 3.4] }, { tilt: 0.75, roll: -0.9, sp: -0.00022, sats: [1.6, 4.7] }];

export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cvs = ref.current!;
    const ctx = cvs.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let yaw = -site.lng * D, pitch = 0.35, vx = 0, drag = false, lx = 0, ly = 0;
    let w = 0, raf = 0, visible = true, col = { dot: "", brand: "", accent: "" };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const f = (n: string) => cs.getPropertyValue(n).trim().replace(/ +/g, ",");
      col = { dot: f("--rgb-dot"), brand: f("--rgb-brand"), accent: f("--rgb-accent") };
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cvs.clientWidth;
      cvs.width = w * dpr; cvs.height = w * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      if (Math.round(now / 16) % 30 === 0) readColors();
      const time = reduce ? 0 : now;
      if (!drag) { yaw += vx + (reduce ? 0 : 0.0025); vx *= 0.95; }
      const c = w / 2, R = w * 0.31;
      const sy = Math.sin(yaw), cyw = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
      const P = (v: V): V => {
        const x1 = v[0] * cyw + v[2] * sy, z1 = -v[0] * sy + v[2] * cyw;
        return [c + x1 * R, c - (v[1] * cp - z1 * sp) * R, v[1] * sp + z1 * cp];
      };
      const rgba = (k: string, a: number) => `rgba(${k},${a})`;
      ctx.clearRect(0, 0, w, w);

      const g = ctx.createRadialGradient(c - R * 0.35, c - R * 0.35, R * 0.1, c, c, R);
      g.addColorStop(0, rgba(col.brand, 0.28)); g.addColorStop(1, rgba(col.brand, 0.03));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba(col.accent, 0.4); ctx.lineWidth = 1; ctx.stroke();

      for (const d of DOTS) {
        const [x, y, z] = P(d);
        ctx.fillStyle = rgba(col.dot, z > 0 ? 0.18 + 0.6 * z : 0.07);
        const s = z > 0 ? 1.5 : 1;
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }

      ARCS.forEach(([a, b], i) => {
        ctx.strokeStyle = rgba(col.accent, 0.38); ctx.lineWidth = 1; ctx.beginPath();
        let pen = false;
        for (let k = 0; k <= 36; k++) {
          const [x, y, z] = P(arcPt(a, b, k / 36));
          if (z < -0.05) { pen = false; continue; }
          pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true;
        }
        ctx.stroke();
        const t = ((time * 0.00016 * (0.7 + (i % 5) * 0.15)) + i * 0.173) % 1;
        for (let k = 0; k < 5; k++) {
          const [x, y, z] = P(arcPt(a, b, Math.max(0, t - k * 0.012)));
          if (z < 0) continue;
          ctx.fillStyle = rgba(col.accent, k === 0 ? 1 : 0.5 - k * 0.09);
          ctx.beginPath(); ctx.arc(x, y, k === 0 ? 2.4 : 1.6, 0, 7); ctx.fill();
          if (k === 0) { ctx.fillStyle = rgba(col.accent, 0.22); ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
        }
      });

      [...CITIES, HQ].forEach((v, i) => {
        const [x, y, z] = P(v);
        if (z < 0) return;
        const hq = i === CITIES.length;
        ctx.fillStyle = rgba(hq ? col.accent : col.dot, 1);
        ctx.beginPath(); ctx.arc(x, y, hq ? 4 : 2.2, 0, 7); ctx.fill();
        if (hq) {
          const ph = (time % 1800) / 1800;
          ctx.strokeStyle = rgba(col.accent, 1 - ph); ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(x, y, 5 + ph * 16, 0, 7); ctx.stroke();
        }
      });

      for (const r of RINGS) {
        const at = (th: number): V => {
          const x = Math.cos(th), s = Math.sin(th);
          const y1 = -s * Math.sin(r.tilt), z = s * Math.cos(r.tilt);
          return [c + (x * Math.cos(r.roll) - y1 * Math.sin(r.roll)) * R * 1.42, c - (x * Math.sin(r.roll) + y1 * Math.cos(r.roll)) * R * 1.42, z];
        };
        const hidden = (p: V) => p[2] < 0 && Math.hypot(p[0] - c, p[1] - c) < R;
        ctx.strokeStyle = rgba(col.brand, 0.35); ctx.lineWidth = 1; ctx.beginPath();
        let pen = false;
        for (let k = 0; k <= 90; k++) {
          const p = at((k / 90) * Math.PI * 2);
          if (hidden(p)) { pen = false; continue; }
          pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true;
        }
        ctx.stroke();
        for (const s0 of r.sats) {
          const p = at(s0 + time * r.sp);
          if (hidden(p)) continue;
          ctx.fillStyle = rgba(col.accent, 0.25); ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.fill();
          ctx.fillStyle = rgba(col.accent, 1); ctx.beginPath(); ctx.arc(p[0], p[1], 3, 0, 7); ctx.fill();
        }
      }
    };

    const down = (e: PointerEvent) => { drag = true; lx = e.clientX; ly = e.clientY; cvs.setPointerCapture(e.pointerId); cvs.style.cursor = "grabbing"; };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      vx = (e.clientX - lx) * 0.006; yaw += vx;
      if (e.pointerType === "mouse") pitch = Math.max(-1, Math.min(1, pitch + (e.clientY - ly) * 0.004));
      lx = e.clientX; ly = e.clientY;
    };
    const up = () => { drag = false; cvs.style.cursor = "grab"; };

    readColors(); resize();
    const ro = new ResizeObserver(resize); ro.observe(cvs);
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting)); io.observe(cvs);
    cvs.addEventListener("pointerdown", down); cvs.addEventListener("pointermove", move);
    cvs.addEventListener("pointerup", up); cvs.addEventListener("pointercancel", up);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      cvs.removeEventListener("pointerdown", down); cvs.removeEventListener("pointermove", move);
      cvs.removeEventListener("pointerup", up); cvs.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <canvas ref={ref} role="img" aria-label="Globe interaktif dengan koneksi jaringan antar kota" className="aspect-square w-full cursor-grab touch-pan-y select-none" />
  );
}
