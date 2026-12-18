"use client";

import Image from "next/image";
import { Download, Eye } from "lucide-react";
import { useCv } from "./CvContext";
import { site } from "@/data/site";

export default function CvCard() {
  const { size, preview } = useCv();

  return (
    <div className="flex w-full max-w-[380px] items-center gap-3.5 rounded-2xl border border-line bg-white p-2.5 pr-4">
      <button
        type="button"
        onClick={preview}
        aria-label="Preview CV"
        className="relative h-[74px] w-[54px] shrink-0 cursor-pointer overflow-hidden rounded-lg border border-line bg-white"
      >
        <Image src="/cv-thumb.jpg" alt="" fill sizes="54px" className="object-cover object-top" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">Imran_Khan_CV.pdf</p>
        <p className="mt-0.5 mb-2 text-xs text-subtle">PDF · {size} · 1 page</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={preview}
            aria-label="Preview CV"
            title="Preview"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-edge bg-white text-ink hover:bg-paper"
          >
            <Eye size={17} aria-hidden="true" />
          </button>
          <a
            href={site.cv}
            download
            aria-label="Download CV"
            title="Download"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white no-underline hover:bg-accent-dark"
          >
            <Download size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
