import Image from "next/image";
import Button from "./Button";
import Tag from "./Tag";
import { featured, projects, site } from "@/data/site";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto flex max-w-[1120px] scroll-mt-20 flex-col gap-7 px-6 pt-6 pb-18">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-4xl tracking-tight">Selected projects</h2>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="text-[15px] font-semibold">
          All projects on GitHub →
        </a>
      </div>

      <article className="flex flex-wrap overflow-hidden rounded-[20px] border border-line bg-white">
        <div className="flex-[1_1_480px] p-3 md:p-4">
          <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl bg-[#7b3aec] md:min-h-[380px]">
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              sizes="(max-width: 900px) 100vw, 560px"
              className="object-contain object-center"
            />
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4 p-7 md:py-9 md:pr-9 md:pl-6">
          <p className="text-[13px] font-semibold tracking-wider text-accent uppercase">{featured.label}</p>
          <h3 className="font-display text-3xl font-semibold">{featured.title}</h3>
          <p className="leading-relaxed text-body">{featured.description}</p>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed">
            {featured.highlights?.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {featured.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div className="mt-1 flex flex-wrap gap-3">
            <Button href={featured.live} external>
              Live demo
            </Button>
            <Button href={featured.code} variant="secondary" external>
              View code
            </Button>
          </div>
        </div>
      </article>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-white">
            <div className="p-3 pb-0 md:p-4 md:pb-0">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-[#e9ebf3]">
                <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 768px) 100vw, 540px" className="object-cover object-top" />
              </div>
            </div>
            <div className="flex flex-col gap-3 p-7">
              <p className="text-[13px] font-semibold tracking-wider text-subtle uppercase">{p.label}</p>
              <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-body">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="flex gap-5 text-[15px] font-semibold">
                <a href={p.live} target="_blank" rel="noopener noreferrer">
                  Live demo
                </a>
                <a href={p.code} target="_blank" rel="noopener noreferrer">
                  Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
