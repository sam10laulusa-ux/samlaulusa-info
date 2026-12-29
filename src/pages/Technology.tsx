import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { aiProjects, football } from "@/data/ai";
import { ProjectCard, work } from "@/components/ProjectCard";
import { PassingChart } from "@/components/PassingChart";
import NotFound from "./NotFound";

export function AICaseStudy() {
  const { slug } = useParams();
  const project = aiProjects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;
  return (
    <article className="container-x page-shell">
      <Link className="back-link" to="/ai-technology">
        <ArrowLeft size={16} />
        Software projects
      </Link>
      <header className="page-intro">
        <h1>
          {project.title}
          {slug === football.slug && <span> · Football stats</span>}
        </h1>
        <p>{project.summary}</p>
        {project.url && (
          <a
            className="solid-link"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            Visit Makaia Sportswear
          </a>
        )}
      </header>
      {slug === football.slug && <PassingChart />}
      <div className="case-layout">
        <div>
          {project.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
        <aside>
          <h2>Built with</h2>
          <p>{project.tools.join(", ")}</p>
          {slug === football.slug && (
            <p>
              {project.title} runs on my laptop. The demo above uses fictional
              plays from its test game.
            </p>
          )}
          {slug?.startsWith("makaia") && (
            <Link className="text-link" to="/business">
              How I run Makaia
            </Link>
          )}
        </aside>
      </div>
    </article>
  );
}

export default function Technology() {
  return (
    <section className="container-x page-shell">
      <header className="page-intro">
        <h1>Software projects</h1>
        <p>
          I use AI to help write code. For Makaia’s customer tracker, I
          described how I follow up with a coach, then tested whether I could
          find the last conversation when a reminder came due.
        </p>
      </header>
      <div className="project-rows">
        {[work.football, work.crm, work.stores].map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
