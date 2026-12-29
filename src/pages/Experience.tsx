import { Link } from "react-router";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <div className="container-x page-shell">
      <header className="page-intro">
        <h1>Work history</h1>
        <Link to="/resume" className="text-link">
          View my résumé
        </Link>
      </header>

      <div className="divide-y divide-border border-y border-border">
        {experience.map(
          ({ org, role, dates, location, summary, detail, project }) => (
            <article
              key={org}
              className="grid gap-4 py-9 md:grid-cols-[1fr_1.4fr] md:gap-12"
            >
              <header>
                <h2 className="text-2xl md:text-3xl">{role}</h2>
                <p className="mt-2">
                  {org}
                  {location && ` · ${location}`}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{dates}</p>
              </header>
              <div className="max-w-2xl space-y-4 text-muted-foreground">
                <p>{summary}</p>
                {detail && <p>{detail}</p>}
                {project && (
                  <Link className="text-link text-foreground" to={project.path}>
                    {project.label}
                  </Link>
                )}
              </div>
            </article>
          ),
        )}
      </div>
    </div>
  );
}
