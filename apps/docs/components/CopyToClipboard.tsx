"use client";

import { Tooltip, useClipboard } from "@swirski/ui";

type CopyToClipboardProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
};

function CopyIcon() {
  return (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M8 3h12v12h-4v4H4V7h4V3Z"
        fill="#0057FF"
        stroke="#0B0B0C"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M8 7h8v12H4V7h4Z"
        fill="#FFFFFF"
        stroke="#0B0B0C"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path d="M8 11h4M8 15h5" stroke="#0B0B0C" strokeWidth="2.5" />
    </svg>
  );
}

function CopiedIcon() {
  return (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M4 12.5 9.2 18 20 6"
        stroke="#0B0B0C"
        strokeLinecap="square"
        strokeLinejoin="round"
        strokeWidth="5"
      />
      <path
        d="M4 12.5 9.2 18 20 6"
        stroke="#00D084"
        strokeLinecap="square"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export default function CopyToClipboard({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className = "",
}: CopyToClipboardProps) {
  const { copied, copy, error } = useClipboard();
  const feedback = copied ? copiedLabel : error ? "Copy failed" : label;

  async function handleCopy() {
    await copy(value).catch(() => {});
  }

  return (
    <span className={className}>
      <Tooltip content={feedback}>
        <button
          aria-label={feedback}
          aria-live="polite"
          className="grid size-11 place-items-center border-4 border-docs-ink bg-[#FFD400] text-black shadow-[4px_4px_0_var(--sw-color-shadow)] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          onClick={handleCopy}
          type="button"
        >
          {copied ? <CopiedIcon /> : <CopyIcon />}
          <span className="sr-only">{feedback}</span>
        </button>
      </Tooltip>
    </span>
  );
}
