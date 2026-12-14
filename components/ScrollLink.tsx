"use client";
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function ScrollLink({ href, onClick, ...rest }: Props) {
  return (
    <a
      href={href}
      {...rest}
      onClick={(e) => {
        const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
        const behavior = smooth ? "smooth" : "auto";
        if (href === "#") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior });
        } else {
          const el = document.querySelector(href);
          if (!el) return;
          e.preventDefault();
          el.scrollIntoView({ behavior, block: "start" });
        }
        window.dispatchEvent(new CustomEvent("fds:nav", { detail: href }));
        history.replaceState(null, "", window.location.pathname);
        onClick?.(e);
      }}
    />
  );
}