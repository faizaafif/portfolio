import {
  about,
  contact,
  cpStats,
  education,
  profile,
  projects,
  recruiter,
  skillGroups,
} from "@/lib/content";

const strip = (s: string) => s.replace(/\*\*/g, "");

/**
 * Server-rendered, visually hidden text version of the whole site, so search engines and
 * screen readers get every fact without depending on which windows are open.
 */
export function SeoContent() {
  return (
    <div className="sr-only">
      <h1>
        {profile.name}: {profile.role}
      </h1>
      <p>{recruiter.sub}</p>
      <p>{about.paragraph}</p>

      <h2>Experience</h2>
      <p>{recruiter.cards[0].body}</p>

      <h2>Projects</h2>
      {projects.map((p) => (
        <section key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.pitch}</p>
          <ul>
            {p.facts.map((f) => (
              <li key={f.label}>
                {f.label}: {f.value}
              </li>
            ))}
          </ul>
          <ul>
            {p.caseStudy.decisions.map((d) => (
              <li key={d}>{strip(d)}</li>
            ))}
          </ul>
          <p>Stack: {p.tags.join(", ")}</p>
        </section>
      ))}

      <h2>Education</h2>
      <ul>
        {education.entries.map((e) => (
          <li key={e.folder}>
            {e.school}: {e.qualification} ({e.kicker.split(" · ")[1]}).{" "}
            {e.facts.map((f) => `${f.label}: ${f.value}`).join("; ")}
          </li>
        ))}
      </ul>

      <h2>Competitive programming</h2>
      <ul>
        {cpStats.rows.map((r) => (
          <li key={r.key}>
            {r.key}: {r.value}
          </li>
        ))}
      </ul>

      <h2>Skills</h2>
      {skillGroups.map((g) => (
        <p key={g.title}>
          {g.title}: {g.items.join(", ")}
        </p>
      ))}

      <h2>Contact</h2>
      <ul>
        {contact.rows.map((r) => (
          <li key={r.key}>
            <a href={r.href}>
              {r.key}: {r.display}
            </a>
          </li>
        ))}
        <li>
          <a href={profile.resumeUrl}>Resume (PDF)</a>
        </li>
      </ul>
    </div>
  );
}
