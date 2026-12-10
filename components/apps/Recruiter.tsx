"use client";

import { profile, recruiter } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";
import { Button, LinkButton } from "@/components/ui/Button";
import { DownloadIcon } from "@/components/icons/UiIcons";

export default function Recruiter() {
  const close = useDesktop((s) => s.close);

  return (
    <div className="mx-auto max-w-[920px] px-5 py-8 sm:py-12">
      <p className="inline-block rounded-full border-2 border-ink bg-recruiter-light px-3 py-1 font-mono text-xs font-bold tracking-wider text-ink">
        {recruiter.badge}
      </p>
      <h2 className="mt-4 font-pixel text-[34px] font-bold leading-tight text-ink sm:text-[46px]">
        {recruiter.heading}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">{recruiter.sub}</p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {recruiter.cards.map((c) => (
          <li key={c.title} className="rounded-xl border-2 border-ink bg-paper p-5 shadow-hard">
            <h3 className="font-mono text-xs font-bold tracking-wider text-purple">{c.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{c.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <LinkButton href={profile.resumeUrl} download={profile.resumeFileName}>
          <DownloadIcon size={16} /> Download resume (PDF)
        </LinkButton>
        <LinkButton variant="secondary" href={`mailto:${profile.email}`}>
          {profile.email}
        </LinkButton>
        <Button variant="recruiter" onClick={() => close("recruiter")}>
          {recruiter.explore}
        </Button>
      </div>
    </div>
  );
}
