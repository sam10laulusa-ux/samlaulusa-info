import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, type ProjectImage } from "@/data/content";
import { featuredPhotos } from "@/data/photography";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;

  const gallery: ProjectImage[] = project.gallery ?? featuredPhotos.slice(0, 2);
  const apparel = slug === "makaia-sportswear";
  return (
    <article className="container-x page-shell">
      <Link className="back-link" to="/portfolio">
        <ArrowLeft size={16} />
        All projects
      </Link>
      <header className="page-intro">
        <h1>{project.title}</h1>
        {apparel ? (
          <p>
            At Makaia, I design and supply uniforms for schools and clubs. These
            are the mockups I use to show teams how a design looks across a full
            kit.
          </p>
        ) : (
          <p>{project.summary}</p>
        )}
        <div className="related-links">
          {project.links?.map(({ label, url }) =>
            url.startsWith("/") ? (
              <Link key={url} to={url} className="text-link">
                {label}
              </Link>
            ) : (
              <a
                key={url}
                className="text-link"
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                {label} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ),
          )}
        </div>
      </header>
      <section className="story">
        <h2>{project.story.title}</h2>
        <p>{project.story.text}</p>
      </section>
      <div className={`design-gallery gallery-${slug}`}>
        {gallery.map(({ src, alt, caption }, i) => (
          <figure key={src}>
            <div>
              <img src={src} alt={alt} loading={i < 2 ? "eager" : "lazy"} />
            </div>
            <figcaption>
              {caption}
              {apparel && " · Design mockup"}
            </figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}
