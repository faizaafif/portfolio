"use client";

import { SHOW_PLACEHOLDERS, projects, type Project } from "@/lib/content";
import { useDesktop } from "@/lib/windowStore";
import { ChipList, FactsTable, Kicker } from "@/components/ui/Bits";
import { Button, LinkButton } from "@/components/ui/Button";
import { ExternalIcon } from "@/components/icons/UiIcons";
import { Placeholder } from "@/components/ui/Rich";
import { useState } from "react";

function Readme({ project }: { project: Project }) {
  const open = useDesktop((s) => s.open);

  return (
    <article className="space-y-4 p-5 sm:p-6">
      <Kicker>{project.kicker}</Kicker>
      <h2 className="font-mono text-[26px] font-bold leading-tight text-ink sm:text-[30px]">
        {project.title}
      </h2>
      <p className="text-base leading-relaxed text-ink-soft">{project.pitch}</p>

      {project.demo && (
        <Demo src={project.demo.src} alt={project.demo.alt} ready={project.demo.ready} />
      )}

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

/** Demo GIF slot: left out until the GIF is added (demo.ready in lib/content.ts), or shown as a placeholder. */
function Demo({ src, alt, ready }: { src: string; alt: string; ready: boolean }) {
  const [failed, setFailed] = useState(!ready);
  if (failed && !SHOW_PLACEHOLDERS) return null;
  return (
    <div className="grid min-h-[160px] place-items-center overflow-hidden rounded-lg border-2 border-dashed border-ink/40 bg-paper">
      {failed ? (
        <p className="p-4 text-center text-sm text-ink-muted">
          <Placeholder text="[demo GIF: leaf → heatmap]" />
        </p>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- animated GIF, served as-is
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full"
          onError={() => setFailed(true)}
        />
      )}
    </div>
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
