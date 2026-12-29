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
        AI &amp; Technology
      </Link>
      <header className="page-intro">
        <h1>{project.title}</h1>
        <p>{project.intro}</p>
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
        <h1>Building software with AI</h1>
        <p>
          I’m interested in how small business owners can build and maintain
          their own software. When a coach calls, I want to see our last
          conversation and any follow-ups I’ve promised. I can describe that
          screen to Codex, an AI coding assistant, then test it against the way
          I actually work at Makaia.
        </p>
        <p className="mt-4">
          I’ve taken that approach beyond Makaia, too. First and Data gives me a
          way to explore the questions I have as a football fan, like how much
          of a quarterback’s passing yardage comes after the catch.
        </p>
      </header>
      <div className="project-rows">
        {[work.crm, work.stores, work.football].map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
