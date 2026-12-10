"use client";

import { Fragment } from "react";
import { projects, type Project } from "@/lib/content";
import { FactsTable, Kicker } from "@/components/ui/Bits";
import { LinkButton } from "@/components/ui/Button";
import { Rich, isPlaceholder } from "@/components/ui/Rich";
import { ArrowIcon, ExternalIcon } from "@/components/icons/UiIcons";

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-ink/15 py-6">
      <h3 className="mb-3 flex items-baseline gap-3 font-mono text-lg font-bold text-ink">
        <span className="text-sm text-purple">{n}</span>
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
        <Section n="01" title="Problem">
          {cs.problem.map((t) => (
            <Body key={t} text={t} />
          ))}
        </Section>

        <Section n="02" title="Approach & architecture">
          {cs.approach.intro.map((t) => (
            <Body key={t} text={t} />
          ))}
          {cs.approach.pipelines.map((pl, i) => (
            <div key={i} className="pt-2">
              {pl.title && <p className="mb-2 font-mono text-sm font-bold text-ink">{pl.title}</p>}
              <ol
                className="flex flex-wrap items-stretch gap-2"
                aria-label={pl.title ?? "Pipeline"}
              >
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
          {cs.approach.bullets && <Bullets items={cs.approach.bullets} />}
        </Section>

        <Section n="03" title="Key decisions & trade-offs">
          <Bullets items={cs.decisions} />
          {cs.decisionsTodo && <Todo text={cs.decisionsTodo} />}
        </Section>

        <Section n="04" title="Results">
          {cs.results.length > 0 && (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {cs.results.map((m) => (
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
          {cs.resultsNote && <Todo text={cs.resultsNote} />}
        </Section>

        <Section n="05" title="What I'd do differently">
          {cs.learnings.map((t) => (
            <Body key={t} text={t} />
          ))}
        </Section>

        <Section n="06" title="Links">
          {cs.linksNote && <p>{cs.linksNote}</p>}
          {cs.links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {cs.links.map((l, i) =>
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
        </Section>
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
