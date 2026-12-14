// Warna bersama untuk ilustrasi. Semua ikut tema terang/gelap lewat variabel CSS.
export const L = "var(--lane)";
export const FG = (a: number) => `rgb(var(--rgb-fg) / ${a})`;
export const PANEL = "rgb(var(--rgb-panel))";
export const BG = "rgb(var(--rgb-bg))";

export type SceneProps = { active: number; pick: (i: number) => void; motion: boolean };

// Redupkan bagian yang tidak sedang dipilih
export const dim = (on: boolean) => ({ opacity: on ? 1 : 0.55, transition: "opacity .4s" });
