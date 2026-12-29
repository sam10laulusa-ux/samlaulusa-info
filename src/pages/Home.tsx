import { Link } from "react-router";
import { football, footballPath } from "@/data/ai";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { person, uniforms } from "@/data/content";
import { ProjectCard, work } from "@/components/ProjectCard";

export default function Home() {
  return (
    <div className="container-x">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="location">
            <MapPin size={17} aria-hidden="true" />
            {person.location}
          </p>
          <h1>
            Founder and owner of{" "}
            <span>
              <Link to="/business">Makaia Sportswear</Link>
            </span>
          </h1>
          <div className="hero-intro">
            <p>
              I’m Sam Laulusa. Coaches work directly with me to design their
              team’s uniforms. I negotiate pricing with my manufacturer and
              oversee every order through production.
            </p>
            <p>
              I built our{" "}
              <Link to="/ai-technology/makaia-commerce">
                online team stores
              </Link>{" "}
              with help from AI. My football stats app,{" "}
              <Link to={footballPath}>{football.title}</Link>, compares NFL and
              college players.
            </p>
          </div>
          <div className="hero-actions">
            <a className="solid-link" href="#work">
              See my work <ArrowDown size={17} aria-hidden="true" />
            </a>
            <Link className="text-link" to="/contact">
              Contact me
            </Link>
          </div>
        </div>
        <img
          className="hero-portrait"
          src="/assets/portrait.jpg"
          width="1333"
          height="2000"
          alt="Sam Laulusa"
          fetchPriority="high"
        />
      </section>
      <section className="home-work" id="work" aria-labelledby="work-title">
        <div className="work-heading">
          <h2 id="work-title">Selected work</h2>
          <Link className="text-link" to="/portfolio">
            All projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="featured-grid">
          <ProjectCard
            heading="h3"
            project={{
              ...work.makaia,
              cover: uniforms[1],
              category: "Custom teamwear",
              summary:
                "Utah Little Rugby’s jersey features a mountain skyline at sunset.",
            }}
            featured
          />
          <ProjectCard heading="h3" project={work.football} featured />
        </div>
        <div className="project-rows">
          <ProjectCard heading="h3" project={work.crm} />
          <ProjectCard heading="h3" project={work.league} />
          <ProjectCard
            heading="h3"
            project={{ ...work.photos, url: "/photography" }}
          />
        </div>
      </section>
    </div>
  );
}
