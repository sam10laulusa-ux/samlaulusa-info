import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { makaiaFounded, uniforms } from "@/data/content";

export default function Business() {
  const kit = uniforms[1];
  return (
    <div className="container-x page-shell">
      <div className="business-feature">
        <header className="page-intro">
          <p className="eyebrow">My business</p>
          <h1>Makaia Sportswear</h1>
          <p>
            I founded Makaia in {makaiaFounded}. I design and supply uniforms
            for schools and clubs, from youth rugby kits to volleyball jerseys.
          </p>
          <a
            className="solid-link"
            href="https://makaiasportswear.com"
            target="_blank"
            rel="noreferrer"
          >
            Visit Makaia Sportswear{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </header>
        <figure>
          <img src={kit.src} alt={kit.alt} width="1400" height="1050" />
          <figcaption>{kit.caption} uniform mockup</figcaption>
        </figure>
      </div>
      <div className="business-details">
        <section>
          <h2>Designing for a team</h2>
          <p>
            I ask the coach what the team needs and which colors and logos they
            want to use. Then I draw up the front and back so we can see how the
            team crest and player numbers fit into the design. Once the coach
            signs off, we confirm sizes for the roster.
          </p>
          <Link className="text-link" to="/portfolio/makaia-sportswear">
            See uniform designs
          </Link>
        </section>
        <section>
          <h2>Orders and follow-ups</h2>
          <p>
            A coach might choose the uniform while families order their own
            gear. I built{" "}
            <Link to="/ai-technology/makaia-commerce">online team stores</Link>{" "}
            so each family can go straight to the right items. On my end, I keep
            the team’s contacts and notes together in{" "}
            <Link to="/ai-technology/makaia-crm">Makaia CRM</Link> so I know
            where we left off when the next season comes around.
          </p>
          <Link className="text-link" to="/contact">
            Ask about uniforms
          </Link>
        </section>
      </div>
    </div>
  );
}
