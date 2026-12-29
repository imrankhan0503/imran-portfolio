import Button from "./Button";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-ink text-white">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-8 px-6 py-18">
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-3">
          <h2 className="font-display text-4xl tracking-tight">Let&apos;s work together</h2>
          <p className="text-[17px] leading-relaxed text-[#c9cbd3]">
            I&apos;m doing my LIA at TXL IT from January to May 2027 and I&apos;m open to junior frontend roles after that. I&apos;d be glad to show you my projects.
          </p>
          <p className="text-[17px]">
            Email:{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-white">
              {site.email}
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={`mailto:${site.email}?subject=LIA%20internship`} variant="light">
            Email me
          </Button>
          <Button href={site.linkedin} variant="outline-dark" external>
            LinkedIn
          </Button>
          <Button href={site.github} variant="outline-dark" external>
            GitHub
          </Button>
        </div>
      </div>
      <p className="px-6 pb-8 text-center text-[13px] text-[#9da0aa]">
        © {new Date().getFullYear()} Imran Khan · Built with Next.js, TypeScript and Tailwind CSS
      </p>
    </footer>
  );
}
