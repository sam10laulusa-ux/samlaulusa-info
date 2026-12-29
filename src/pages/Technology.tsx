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
        Technology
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
        <h1>Technology projects</h1>
        <p>
          My interest in programming has taken me from building tools for Makaia
          to charting football stats in First and Data. I’m also starting a few
          small personal projects in electronics and cybersecurity.
        </p>
        <p className="mt-4">
          I’m interested in how small business owners can use AI to build
          software they can maintain themselves. When I built Makaia’s customer
          tracker, I told Codex, an AI coding assistant, what I needed to see
          when a coach called. Then I tested how easily I could find our last
          conversation and check what I’d promised to do next.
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
