import Image from "next/image";
import Button from "./Button";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-12 px-6 pt-16 pb-16 md:pt-20">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
        <p className="inline-flex items-center gap-2 self-start rounded-full bg-[#e6f4ea] px-3 py-1.5 text-sm font-semibold text-[#14532d]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#16a34a]" />
          Available for LIA · {site.lia}
        </p>
        <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Frontend developer building real web apps with React, Next.js and Supabase.
        </h1>
        <p className="max-w-[620px] text-lg leading-relaxed text-body">
          I&apos;m Imran Khan, a Frontend Developer student at Futuregames in Stockholm. I&apos;m looking for a LIA
          internship where I can ship features with a real team.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="#projects">See my projects</Button>
          <Button href={site.cv} variant="secondary" external>
            Download CV (PDF)
          </Button>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          <li>Stockholm, Sweden</li>
          <li>English – professional</li>
          <li>Swedish – learning</li>
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
        </ul>
      </div>
      <div className="relative aspect-[4/5] w-full max-w-[340px] flex-[1_1_280px] overflow-hidden rounded-[20px] bg-[#e4e6ef]">
        <Image
          src="/imran.jpg"
          alt="Portrait of Imran Khan"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 340px"
          className="object-cover object-top"
        />
      </div>
    </section>
  );
}
