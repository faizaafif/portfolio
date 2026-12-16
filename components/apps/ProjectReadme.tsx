"use client";

import { SHOW_PLACEHOLDERS, projects, type Project } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";
import { ChipList, FactsTable, Kicker } from "@/components/ui/Bits";
import { Button, LinkButton } from "@/components/ui/Button";
import { ExternalIcon } from "@/components/icons/UiIcons";
import { Placeholder } from "@/components/ui/Rich";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

function Readme({ project }: { project: Project }) {
  const open = useDesktop((s) => s.open);

  return (
    <article className="space-y-4 p-5 sm:p-6">
      <Kicker>{project.kicker}</Kicker>
      <h2 className="font-mono text-[26px] font-bold leading-tight text-ink sm:text-[30px]">
        {project.title}
      </h2>
      <p className="text-base leading-relaxed text-ink-soft">{project.pitch}</p>

      {project.demo && <Demo demo={project.demo} />}

      <FactsTable facts={project.facts} />
      <ChipList items={project.tags} label="Tech stack" />

      <div className="flex flex-wrap gap-3 pt-1">
        <Button onClick={() => open(`case-${project.id}`)}>Read case study</Button>
        <LinkButton variant="secondary" href={project.github} external>
          GitHub <ExternalIcon size={16} />
        </LinkButton>
      </div>
    </article>
  );
}

/**
 * Demo video: a short, silent screen recording that plays on a loop, with a pause button.
 * With reduced motion it waits on its first frame until played. Left out until the files are
 * in /public (demo.ready in lib/content.ts), or shown as a placeholder while SHOW_PLACEHOLDERS is on.
 */
function Demo({ demo }: { demo: NonNullable<Project["demo"]> }) {
  const [failed, setFailed] = useState(!demo.ready);
  const reducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reducedMotion) v.pause();
    else void v.play().catch(() => {});
  }, [reducedMotion]);

  if (failed && !SHOW_PLACEHOLDERS) return null;
  if (failed)
    return (
      <div className="grid min-h-[160px] place-items-center rounded-lg border-2 border-dashed border-ink/40 bg-paper">
        <p className="p-4 text-center text-sm text-ink-muted">
          <Placeholder text="[demo video: leaf → heatmap]" />
        </p>
      </div>
    );

  return (
    <figure className="relative overflow-hidden rounded-lg border-2 border-ink bg-paper shadow-hard">
      <video
        ref={videoRef}
        src={demo.src}
        poster={demo.poster}
        aria-label={demo.alt}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        className="block aspect-[1200/592] w-full"
      />
      <button
        type="button"
        onClick={() => {
          const v = videoRef.current;
          if (!v) return;
          if (v.paused) void v.play().catch(() => {});
          else v.pause();
        }}
        aria-label={playing ? "Pause demo video" : "Play demo video"}
        className="absolute bottom-2 right-2 grid h-9 min-w-9 place-items-center rounded-md border-2 border-ink bg-paper px-2 font-mono text-xs font-bold text-ink shadow-hard hover:bg-purple-soft"
      >
        {playing ? "❚❚ pause" : "▶ play"}
      </button>
    </figure>
  );
}

const byId = (id: Project["id"]) => projects.find((p) => p.id === id) as Project;

export function UgaoReadme() {
  return <Readme project={byId("ugao")} />;
}

export function SmartDeskReadme() {
  return <Readme project={byId("smart_desk")} />;
}

export function CareerConsultantReadme() {
  return <Readme project={byId("career_consultant")} />;
}
