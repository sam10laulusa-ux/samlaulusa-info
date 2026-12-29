import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { aiProjects, football } from "@/data/ai";
import { projects, uniforms, type ProjectImage } from "@/data/content";
import { PassingField } from "./PassingChart";

interface WorkItem {
  slug: string;
  title: string;
  category: string;
  summary: string;
  url: string;
  cover?: ProjectImage;
}

function design(slug: string) {
  const project = projects.find((p) => p.slug === slug)!;
  return { ...project, url: `/portfolio/${slug}` };
}

function software(slug: string, cover?: ProjectImage) {
  const project = aiProjects.find((p) => p.slug === slug)!;
  return { ...project, cover, url: `/ai-technology/${slug}` };
}

export const work = {
  makaia: design("makaia-sportswear"),
  football: {
    ...software(football.slug),
    category: "Football stats demo",
    summary:
      "I wanted to make my own charts from NFL and college football stats. Try the demo to see how a 24-yard throw became a 40-yard gain.",
  },
  league: design("utah-rugby-league"),
  crm: software("makaia-crm", {
    src: "/assets/makaia-logo-bone.png",
    alt: "Makaia logo",
  }),
  stores: software("makaia-commerce", uniforms[3]),
  social: design("social-media-campaigns"),
  photos: { ...design("photography"), category: "Personal work" },
};

export function ProjectCard({
  project,
  featured = false,
  heading = "h2",
}: {
  project: WorkItem;
  featured?: boolean;
  heading?: "h2" | "h3";
}) {
  const { url, title, summary, category, cover, slug } = project;
  const Heading = heading;
  return (
    <Link
      className={featured ? "featured-project" : "project-row"}
      to={url}
      aria-describedby={`summary-${slug}`}
      aria-label={
        slug === football.slug ? `${title} football stats demo` : title
      }
    >
      <div className={`project-cover cover-${slug}`}>
        {slug === football.slug ? (
          <PassingField />
        ) : (
          cover && <img src={cover.src} alt={cover.alt} loading="lazy" />
        )}
      </div>
      <div className="project-copy">
        <p className="project-category">{category}</p>
        <Heading>{title}</Heading>
        <p id={`summary-${slug}`}>{summary}</p>
      </div>
      <ArrowUpRight className="project-arrow" size={23} aria-hidden="true" />
    </Link>
  );
}
