import { site } from "@/data/site";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="z-10 md:sticky md:top-0 border-b border-line bg-white/95 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6 py-4"
      >
        <a href="#top" className="font-display text-lg font-bold text-ink no-underline">
          {site.name}
        </a>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-body no-underline hover:text-ink">
              {l.label}
            </a>
          ))}
          <a
            href={site.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center rounded-[10px] bg-accent px-4 text-sm font-semibold text-white no-underline hover:bg-accent-dark"
          >
            Download CV
          </a>
        </div>
      </nav>
    </header>
  );
}
