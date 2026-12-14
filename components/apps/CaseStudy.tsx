"use client";

import { Fragment } from "react";
import { projects, type Project } from "@/lib/content";
import { FactsTable, Kicker } from "@/components/ui/Bits";
import { LinkButton } from "@/components/ui/Button";
import { Rich, isPlaceholder, isShown } from "@/components/ui/Rich";
import { ArrowIcon, ExternalIcon } from "@/components/icons/UiIcons";

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-ink/15 py-6">
      <h3 className="mb-3 flex items-baseline gap-3 font-mono text-lg font-bold text-ink">
        <span className="text-sm text-purple">{String(n).padStart(2, "0")}</span>
        {title}
      </h3>
      <div className="space-y-3 text-[15.5px] leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li
          key={t}
          className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-2 before:w-2 before:rounded-sm before:bg-purple"
        >
          <Rich text={t} />
        </li>
      ))}
    </ul>
  );
}

function Todo({ text }: { text: string }) {
  return (
    <p className="rounded-lg border-2 border-dashed border-purple/50 bg-purple-soft/60 px-3 py-2 font-mono text-[13px] text-purple">
      {text}
    </p>
  );
}

function Body({ text }: { text: string }) {
  return isPlaceholder(text) ? (
    <Todo text={text} />
  ) : (
    <p>
      <Rich text={text} />
    </p>
  );
}

function CaseStudy({ project }: { project: Project }) {
  const cs = project.caseStudy;
  // Placeholders are left out (see SHOW_PLACEHOLDERS), and so is any section with nothing left.
  const problem = cs.problem.filter(isShown);
  const intro = cs.approach.intro.filter(isShown);
  const bullets = cs.approach.bullets?.filter(isShown) ?? [];
  const decisions = cs.decisions.filter(isShown);
  const decisionsTodo = isShown(cs.decisionsTodo) ? cs.decisionsTodo : null;
  const results = cs.results.filter((m) => isShown(m.value));
  const resultsNote = isShown(cs.resultsNote) ? cs.resultsNote : null;
  const learnings = cs.learnings.filter(isShown);
  const links = cs.links.filter((l) => isShown(l.href));

  const sections: { title: string; body: React.ReactNode }[] = [];
  if (problem.length)
    sections.push({
      title: "Problem",
      body: problem.map((t) => <Body key={t} text={t} />),
    });
  sections.push({
    title: "Approach & architecture",
    body: (
      <>
        {intro.map((t) => (
          <Body key={t} text={t} />
        ))}
        {cs.approach.pipelines.map((pl, i) => (
          <div key={i} className="pt-2">
            {pl.title && <p className="mb-2 font-mono text-sm font-bold text-ink">{pl.title}</p>}
            <ol className="flex flex-wrap items-stretch gap-2" aria-label={pl.title ?? "Pipeline"}>
              {pl.steps.map((s, j) => (
                <Fragment key={s.title}>
                  {j > 0 && (
                    <li
                      aria-hidden="true"
                      className="grid place-items-center text-ink-muted max-sm:w-full max-sm:rotate-90"
                    >
                      <ArrowIcon size={16} />
                    </li>
                  )}
                  <li
                    className={`min-w-[120px] flex-1 rounded-lg border-2 bg-paper px-3 py-2.5 ${
                      s.highlight ? "border-purple shadow-hard" : "border-ink"
                    }`}
                  >
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {s.label}
                    </span>
                    <span className="block text-sm font-semibold text-ink">{s.title}</span>
                    <span className="block text-xs text-ink-muted">{s.detail}</span>
                  </li>
                </Fragment>
              ))}
            </ol>
          </div>
        ))}
        {bullets.length > 0 && <Bullets items={bullets} />}
      </>
    ),
  });
  if (decisions.length || decisionsTodo)
    sections.push({
      title: "Key decisions & trade-offs",
      body: (
        <>
          <Bullets items={decisions} />
          {decisionsTodo && <Todo text={decisionsTodo} />}
        </>
      ),
    });
  if (results.length || resultsNote)
    sections.push({
      title: "Results",
      body: (
        <>
          {results.length > 0 && (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {results.map((m) => (
                <li
                  key={m.label}
                  className="rounded-lg border-2 border-ink bg-paper p-3 shadow-hard"
                >
                  <span className="block font-pixel text-[26px] font-bold leading-tight text-ink">
                    <Rich text={m.value} />
                  </span>
                  <span className="block text-xs leading-snug text-ink-muted">{m.label}</span>
                </li>
              ))}
            </ul>
          )}
          {resultsNote && <Todo text={resultsNote} />}
        </>
      ),
    });
  if (learnings.length)
    sections.push({
      title: "What I'd do differently",
      body: learnings.map((t) => <Body key={t} text={t} />),
    });
  if (links.length || cs.linksNote)
    sections.push({
      title: "Links",
      body: (
        <>
          {cs.linksNote && <p>{cs.linksNote}</p>}
          {links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {links.map((l, i) =>
                isPlaceholder(l.href) ? (
                  <span
                    key={l.label}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border-2 border-dashed border-ink/40 px-4 font-mono text-sm text-ink-muted"
                  >
                    {l.label} <Rich text={l.href} />
                  </span>
                ) : (
                  <LinkButton
                    key={l.label}
                    variant={i === 0 ? "primary" : "secondary"}
                    href={l.href}
                    external
                  >
                    {l.label} <ExternalIcon size={16} />
                  </LinkButton>
                ),
              )}
            </div>
          )}
        </>
      ),
    });

  return (
    <article className="p-5 sm:p-7">
      <Kicker>{project.kicker}</Kicker>
      <h2 className="mt-2 font-mono text-[28px] font-bold leading-tight text-ink">
        {project.title}
      </h2>
      <p className="mt-2 text-base text-ink-soft">{project.pitch}</p>
      <div className="mt-5">
        <FactsTable facts={cs.meta} />
      </div>

      <div className="mt-6">
        {sections.map((sec, i) => (
          <Section key={sec.title} n={i + 1} title={sec.title}>
            {sec.body}
          </Section>
        ))}
      </div>
    </article>
  );
}

const byId = (id: Project["id"]) => projects.find((p) => p.id === id) as Project;

export function UgaoCaseStudy() {
  return <CaseStudy project={byId("ugao")} />;
}

export function SmartDeskCaseStudy() {
  return <CaseStudy project={byId("smart_desk")} />;
}

export function CareerConsultantCaseStudy() {
  return <CaseStudy project={byId("career_consultant")} />;
}
