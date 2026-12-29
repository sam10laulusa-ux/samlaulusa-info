import { useState } from "react";
import { Link, useMatch } from "react-router";
import { ProjectCard, work } from "@/components/ProjectCard";

const categories = {
  All: Object.values(work),
  Design: [work.makaia, work.league, work.social],
  Software: [work.football, work.crm, work.stores],
  Photography: [work.photos],
};
type Category = keyof typeof categories;

export default function Work() {
  const allWork = useMatch("/portfolio");
  const [filter, setFilter] = useState<Category>("All");
  const visible = allWork ? categories[filter] : categories.Design;

  return (
    <section className="container-x page-shell">
      <header className="page-intro">
        <h1>{allWork ? "All projects" : "Sports design"}</h1>
        {allWork ? (
          <div
            className="work-filters"
            role="group"
            aria-label="Filter projects"
          >
            {(Object.keys(categories) as Category[]).map((category) => (
              <button
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        ) : (
          <p>
            Through Makaia Sportswear and Utah Rugby League, I get to design for
            the field and for fans. A club badge has to stand out on a player’s
            jersey and still be recognizable in a match announcement on
            someone’s phone.
          </p>
        )}
      </header>
      <div className="project-rows" aria-live="polite">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      {!allWork && (
        <Link to="/portfolio" className="text-link mt-10">
          All projects
        </Link>
      )}
    </section>
  );
}
