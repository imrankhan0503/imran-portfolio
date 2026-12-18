"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Download, ExternalLink, X } from "lucide-react";
import CvCard from "./CvCard";
import { site } from "@/data/site";

type CvContextValue = {
  size: string;
  preview: () => void;
  openSheet: () => void;
};

const CvContext = createContext<CvContextValue | null>(null);

export function useCv() {
  const ctx = useContext(CvContext);
  if (!ctx) throw new Error("useCv must be used inside CvProvider");
  return ctx;
}

export function CvProvider({ size, children }: { size: string; children: React.ReactNode }) {
  const modalRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const preview = useCallback(() => {
    sheetRef.current?.close();
    setModalOpen(true);
    modalRef.current?.showModal();
  }, []);

  const openSheet = useCallback(() => sheetRef.current?.showModal(), []);

  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;
    const onClose = () => setModalOpen(false);
    modal.addEventListener("close", onClose);
    return () => modal.removeEventListener("close", onClose);
  }, []);

  const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  return (
    <CvContext.Provider value={{ size, preview, openSheet }}>
      {children}

      <dialog
        ref={modalRef}
        onClick={closeOnBackdrop}
        aria-label="CV preview"
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-white p-0 backdrop:bg-ink/55 md:m-auto md:h-[90vh] md:w-[min(860px,92vw)] md:rounded-2xl"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <p className="truncate text-sm font-semibold">Imran_Khan_CV.pdf</p>
            <div className="flex items-center gap-2">
              <a
                href={site.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-10 items-center gap-2 rounded-[10px] border border-edge px-3.5 text-sm font-semibold text-ink no-underline hover:bg-paper sm:inline-flex"
              >
                <ExternalLink size={16} aria-hidden="true" />
                Open PDF
              </a>
              <a
                href={site.cv}
                download
                className="inline-flex min-h-10 items-center gap-2 rounded-[10px] bg-accent px-4 text-sm font-semibold text-white no-underline hover:bg-accent-dark"
              >
                <Download size={16} aria-hidden="true" />
                Download
              </a>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => modalRef.current?.close()}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-edge bg-white hover:bg-paper"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain bg-[#e9ebf0] p-3 md:p-6">
            {modalOpen && (
              <Image
                src="/cv-preview.webp"
                alt="Imran Khan's CV, page 1"
                width={1323}
                height={1871}
                sizes="(max-width: 768px) 100vw, 800px"
                className="mx-auto h-auto w-full max-w-[800px] rounded bg-white shadow-[0_4px_20px_rgba(22,24,29,0.12)]"
                unoptimized
              />
            )}
          </div>
        </div>
      </dialog>

      <dialog
        ref={sheetRef}
        onClick={closeOnBackdrop}
        aria-label="My CV"
        className="mx-0 mt-auto mb-0 w-full max-w-none rounded-t-[22px] bg-white p-0 backdrop:bg-ink/50"
      >
        <div className="px-4 pt-2.5 pb-6">
          <div aria-hidden="true" className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#d6d6d0]" />
          <p className="mb-2.5 text-sm font-semibold text-subtle">1 attachment</p>
          <CvCard />
          <button
            type="button"
            onClick={() => sheetRef.current?.close()}
            className="mt-3 h-11 w-full cursor-pointer text-[15px] text-subtle"
          >
            Close
          </button>
        </div>
      </dialog>
    </CvContext.Provider>
  );
}
