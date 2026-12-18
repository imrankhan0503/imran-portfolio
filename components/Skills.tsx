"use client";

import { useState } from "react";
import { skills } from "@/data/site";

export default function Skills() {
  const [selected, setSelected] = useState("nextjs");
  const skill = skills.find((s) => s.id === selected) ?? skills[1];
  const core = skills.filter((s) => s.core);
  const more = skills.filter((s) => !s.core);

  return (
    <section id="skills" className="mx-auto flex max-w-[1120px] scroll-mt-20 flex-col gap-6 px-6 py-18">
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-4xl tracking-tight">Skills</h2>
        <p className="text-[17px] text-body">My core stack, and where I&apos;ve used it. Pick one to see the proof.</p>
      </div>

      <div role="group" aria-label="Core stack" className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-4">
        {core.map((s) => {
          const on = s.id === selected;
          const n = s.uses.length;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={on}
              onClick={() => setSelected(s.id)}
              className={`flex cursor-pointer flex-col gap-2 rounded-[18px] border-2 bg-white p-5.5 text-left transition-shadow ${
                on ? "border-accent shadow-[0_8px_24px_rgba(22,24,29,0.08)]" : "border-line hover:border-edge"
              }`}
            >
              <span
                className={`mb-1 inline-flex h-11 w-11 items-center justify-center rounded-xl font-display text-base font-bold ${
                  on ? "bg-accent text-white" : "bg-tint text-tint-ink"
                }`}
              >
                {s.core?.mono}
              </span>
              <span className="font-display text-2xl font-semibold">{s.name}</span>
              <span className="text-sm font-semibold text-accent">
                {n === 1 ? `Used in ${s.uses[0].project}` : `Used in ${n} projects`}
              </span>
              <span className="text-sm leading-normal text-muted">{s.core?.tagline}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="flex flex-wrap gap-7 rounded-[20px] border border-line bg-white p-7">
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2">
          <p className="text-[13px] font-semibold tracking-wider text-accent uppercase">Where I&apos;ve used it</p>
          <h3 className="font-display text-3xl font-semibold">{skill.name}</h3>
          <p className="text-[15px] leading-relaxed text-body">{skill.note}</p>
        </div>
        <ul className="grid min-w-0 flex-[999_1_520px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
          {skill.uses.map((u) => (
            <li key={u.project} className="flex flex-col gap-1.5 rounded-[14px] bg-paper p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[15px] font-semibold">{u.project}</span>
                {u.href && (
                  <a href={u.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold whitespace-nowrap">
                    Open →
                  </a>
                )}
              </div>
              <span className="text-sm leading-normal text-muted">{u.what}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold text-subtle">Also worked with</p>
        <div role="group" aria-label="Other skills" className="flex flex-wrap gap-2">
          {more.map((s) => {
            const on = s.id === selected;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => setSelected(s.id)}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 text-sm transition-colors ${
                  on ? "border-accent bg-accent text-white" : "border-[#d6d6d0] text-body hover:border-ink"
                }`}
              >
                {s.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
