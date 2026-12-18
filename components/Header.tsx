"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, FileText } from "lucide-react";
import { useCv } from "./cv/CvContext";
import { site } from "@/data/site";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const { preview, openSheet } = useCv();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <header ref={wrapRef} className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-4 py-3 md:px-6 md:py-4">
        <a href="#top" className="font-display text-lg font-bold text-ink no-underline">
          {site.name}
        </a>

        <div className="hidden items-center gap-6 text-[15px] md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-body no-underline hover:text-ink">
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={preview}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[10px] bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            <FileText size={16} aria-hidden="true" />
            My CV
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openSheet();
            }}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3.5 text-sm font-semibold text-white"
          >
            <FileText size={16} aria-hidden="true" />
            CV
          </button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-xl border border-line bg-white"
          >
            <span className={`block h-0.5 w-[18px] rounded bg-ink transition-transform duration-200 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-0.5 w-[18px] rounded bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-[18px] rounded bg-ink transition-transform duration-200 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`absolute inset-x-2.5 top-[calc(100%+8px)] rounded-[18px] border border-line bg-white p-2 shadow-[0_12px_32px_rgba(22,24,29,0.12)] transition duration-200 md:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="flex min-h-12 items-center justify-between rounded-xl px-3 text-base text-ink no-underline hover:bg-paper"
          >
            {l.label}
            <ChevronRight size={18} className="text-[#9da0aa]" aria-hidden="true" />
          </a>
        ))}
        <div className="mx-1 mt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-line px-2 pt-3 pb-1.5">
          <span className="rounded-full bg-[#e6f4ea] px-2.5 py-1 text-xs font-semibold text-[#14532d]">Available for LIA</span>
          <span className="flex gap-4 text-sm font-semibold">
            <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </span>
        </div>
      </div>
    </header>
  );
}
