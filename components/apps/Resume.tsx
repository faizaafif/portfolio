"use client";

import { useState } from "react";
import { profile, resume } from "@/lib/content";
import { Button, LinkButton } from "@/components/ui/Button";
import { DownloadIcon, ExternalIcon, EyeIcon } from "@/components/icons/UiIcons";

const PDF_VIEW = `${profile.resumeUrl}#toolbar=0&navpanes=0&view=FitH`;

export default function Resume() {
  const [viewing, setViewing] = useState(false);

  return (
    <div className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-6">
        <MiniPage />
        <div className="min-w-[220px] flex-1 space-y-3">
          <h2 className="font-mono text-2xl font-bold text-ink">{resume.file}</h2>
          <p className="text-base leading-relaxed text-ink-soft">{resume.blurb}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <LinkButton href={profile.resumeUrl} download={profile.resumeFileName}>
              <DownloadIcon size={16} /> Download PDF
            </LinkButton>
            <Button
              variant="secondary"
              aria-expanded={viewing}
              onClick={() => setViewing((v) => !v)}
            >
              <EyeIcon size={16} /> {viewing ? "Hide" : "View"}
            </Button>
          </div>
        </div>
      </div>

      {viewing && (
        <div className="mt-5 h-[62vh] min-h-[360px] overflow-hidden rounded-lg border-2 border-ink bg-paper shadow-hard">
          <object
            data={PDF_VIEW}
            type="application/pdf"
            className="h-full w-full"
            aria-label="Faiza's resume, PDF preview"
          >
            <div className="grid h-full place-items-center p-6 text-center">
              <div className="space-y-3">
                <p className="text-ink-soft">Your browser can&apos;t show the PDF inline here.</p>
                <LinkButton variant="secondary" href={profile.resumeUrl} external>
                  Open it in a new tab <ExternalIcon size={16} />
                </LinkButton>
              </div>
            </div>
          </object>
        </div>
      )}
    </div>
  );
}

/** Decorative mini page preview. */
function MiniPage() {
  const rows = [
    ["w-1/2 bg-purple", "h-2.5"],
    ["w-3/4 bg-ink/25", "h-1.5"],
    ["w-full bg-lavender", "h-1.5 mt-2"],
    ["w-11/12 bg-ink/20", "h-1.5"],
    ["w-10/12 bg-ink/20", "h-1.5"],
    ["w-full bg-lavender", "h-1.5 mt-2"],
    ["w-full bg-ink/20", "h-1.5"],
    ["w-9/12 bg-ink/20", "h-1.5"],
    ["w-11/12 bg-ink/20", "h-1.5"],
    ["w-full bg-lavender", "h-1.5 mt-2"],
    ["w-10/12 bg-ink/20", "h-1.5"],
    ["w-8/12 bg-ink/20", "h-1.5"],
  ] as const;
  return (
    <div
      aria-hidden="true"
      className="flex h-[220px] w-[170px] shrink-0 flex-col gap-1.5 rounded-md border-2 border-ink bg-paper p-4 shadow-hard"
    >
      {rows.map(([w, h], i) => (
        <span key={i} className={`block rounded-full ${w} ${h}`} />
      ))}
    </div>
  );
}
