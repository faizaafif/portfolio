"use client";

import { welcome } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";
import { WelcomeIllustration } from "@/components/icons/WelcomeIllustration";
import { ArrowIcon, FolderSmallIcon } from "@/components/icons/UiIcons";
import { Button } from "@/components/ui/Button";

export default function Welcome() {
  const open = useDesktop((s) => s.open);
  const minimize = useDesktop((s) => s.minimize);
  const [l1, l2, l3, l4] = welcome.headline;

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 p-6 sm:p-8">
      <WelcomeIllustration className="h-auto w-[230px] shrink-0 sm:w-[290px]" />

      <div className="min-w-[260px] max-w-[440px] flex-1">
        <h1 className="font-pixel text-[40px] font-bold leading-none text-ink sm:text-[60px]">
          <span className="block">{l1}</span>
          <span className="block">{l2}</span>
          <span className="block text-purple">{l3}</span>
          <span className="block">
            <span className="text-outline">{l4}</span>
            <span className="blink-cursor ml-1 text-purple" aria-hidden="true">
              |
            </span>
          </span>
        </h1>

        <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{welcome.intro}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => open("projects")}>
            <FolderSmallIcon />
            {welcome.primaryCta}
            <ArrowIcon size={16} />
          </Button>
          <Button variant="secondary" onClick={() => minimize("welcome")}>
            <span aria-hidden="true">&gt;_</span>
            {welcome.secondaryCta}
          </Button>
        </div>

        <p className="mt-5 font-mono text-xs text-ink-muted">{welcome.hint}</p>
      </div>
    </div>
  );
}
