"use client";

import { contact } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";
import { CopyIcon } from "@/components/icons/UiIcons";

export default function Contact() {
  const showToast = useDesktop((s) => s.showToast);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied");
    } catch {
      showToast("Couldn't copy. Select the text instead.");
    }
  }

  return (
    <div className="space-y-4 p-5 sm:p-6">
      <h2 className="font-pixel text-4xl font-bold text-ink">{contact.heading}</h2>
      <p className="text-base text-ink-soft">{contact.blurb}</p>
      <ul className="space-y-3">
        {contact.rows.map((r) => (
          <li
            key={r.key}
            className="flex items-stretch overflow-hidden rounded-lg border-2 border-ink bg-paper shadow-hard"
          >
            <a
              href={r.href}
              {...(r.key === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="flex min-h-[48px] min-w-0 flex-1 items-center gap-2 px-3 font-mono text-sm text-ink hover:bg-purple-soft"
            >
              <span className="text-ink-muted">{r.key}</span>
              <span aria-hidden="true">→</span>
              <span className="truncate font-bold">{r.display}</span>
            </a>
            <button
              type="button"
              aria-label={`Copy ${r.key}`}
              onClick={() => copy(r.copy)}
              className="grid w-12 shrink-0 place-items-center border-l-2 border-ink text-ink hover:bg-purple-soft"
            >
              <CopyIcon size={17} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
