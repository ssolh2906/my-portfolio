"use client";

import { useEffect, useRef, useState } from "react";

export const CONTACT_EMAIL = "solheetucker@gmail.com";

export type WipInfo = {
  // Short name used in the email subject, e.g. "16S classifier".
  shortName: string;
  // Optional credit line for team projects.
  credit?: string;
};

type Props = {
  title: string | null;
  info: WipInfo | null;
  onClose: () => void;
};

function mailto(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

// Popup for projects that are not public yet. Uses the native <dialog>, so
// Esc, focus trapping and the top layer come from the browser.
export default function WipModal({ title, info, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const open = title !== null && info !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setCopied(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // A click on the backdrop lands on the <dialog> itself.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="wip-title"
      className="m-auto w-[min(92vw,440px)] rounded-3xl border border-slate-200/80 bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-900/40 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="p-7 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-coral-100 px-3 py-1 text-xs font-medium text-coral-600">
              In progress
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-mr-2 rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <h3 id="wip-title" className="mt-5 text-xl font-semibold tracking-tight text-balance">
            {title}
          </h3>
          {info.credit && <p className="mt-1 text-sm text-slate-500">{info.credit}</p>}
          <p className="mt-4 leading-relaxed text-slate-600">
            This project is still in progress, so the details aren&apos;t public yet. If
            you&apos;d like to hear how it&apos;s going, email me. I&apos;m also open to
            coffee chats.
          </p>

          <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3">
            <span className="truncate text-sm font-medium">{CONTACT_EMAIL}</span>
            <button
              type="button"
              onClick={copyEmail}
              className="shrink-0 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={mailto(`About your ${info.shortName}`)}
              className="rounded-full bg-denim-600 px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-denim-700"
            >
              Send an email
            </a>
            <a
              href={mailto("Coffee chat")}
              className="rounded-full border border-slate-200 px-4 py-2.5 text-center text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
            >
              Ask for a coffee chat
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
