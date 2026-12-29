"use client";

import { useEffect, useState } from "react";
import { path } from "@/data/site";
import { ClockIcon, TeamIcon, UserIcon } from "./Icons";

const strengths = [
  {
    icon: <ClockIcon />,
    title: "Calm under pressure",
    text: "Eight years of rush hours taught me to prioritise, stay focused and keep things moving.",
  },
  {
    icon: <TeamIcon />,
    title: "Team player and leader",
    text: "I've led crews on busy shifts and built a website in a 4-person developer team.",
  },
  {
    icon: <UserIcon />,
    title: "Focused on the user",
    text: "Years of serving customers make me think about the person who will actually use the app.",
  },
];

export default function About() {
  const [selected, setSelected] = useState("fg");

  useEffect(() => {
    
    if(new Date () >= new Date("2027-01-04")) setSelected("lia")
  },[])

  const step = path.find((s) => s.id === selected) ?? path[3];

  return (
    <section id="about" className="scroll-mt-20 border-y border-line bg-white">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-10 px-6 py-18">
        <div className="flex max-w-[760px] flex-col gap-3.5">
          <h2 className="font-display text-4xl tracking-tight">About me</h2>
          <p className="text-lg leading-relaxed text-body">
            I&apos;m a Frontend Developer student at Futuregames in Stockholm. I
            first studied Computer Science, then spent about eight years leading shifts
            in a busy restaurant, and now I&apos;m back in tech, turning briefs
            into things people can actually use.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {strengths.map((s) => (
            <div
              key={s.title}
              className="flex flex-col gap-2.5 rounded-2xl bg-paper p-5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-tint text-accent">
                {s.icon}
              </span>
              <h3 className="text-[17px] font-semibold">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-display text-2xl font-semibold">My path</h3>
          <ol
            aria-label="My path"
            className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-2.5"
          >
            {path.map((s) => {
              const on = s.id === selected;
              const next = s.id === "lia";
              return (
                <li key={s.id} className="flex">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelected(s.id)}
                    className={`flex min-h-11 w-full cursor-pointer flex-col gap-1 rounded-[14px] p-4 text-left transition-colors ${
                      on
                        ? "border border-accent bg-accent text-white"
                        : next
                          ? "border border-dashed border-accent bg-white hover:bg-paper"
                          : "border border-edge bg-white hover:bg-paper"
                    }`}
                  >
                    <span
                      className={`text-[13px] font-semibold ${on ? "text-white/85" : "text-accent"}`}
                    >
                      {s.when}
                    </span>
                    <span className="text-base font-semibold">{s.title}</span>
                    <span
                      className={`text-[13px] ${on ? "text-white/85" : "text-subtle"}`}
                    >
                      {s.place}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div
            aria-live="polite"
            className="flex flex-wrap gap-7 rounded-[20px] bg-paper p-7"
          >
            <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-2">
              <p className="text-[13px] font-semibold tracking-wider text-accent uppercase">
                {step.when} · {step.place}
              </p>
              <h4 className="font-display text-2xl font-semibold">
                {step.title}
              </h4>
              <p className="leading-relaxed text-body">{step.did}</p>
            </div>
            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-1.5 rounded-[14px] bg-white p-5">
              <p className="text-[13px] font-semibold text-subtle">
                What it gives me as a developer
              </p>
              <p className="text-[15px] leading-relaxed">{step.gives}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
