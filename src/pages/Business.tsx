import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { uniforms } from "@/data/content";

export default function Business() {
  const kit = uniforms[1];
  return (
    <div className="container-x page-shell">
      <div className="business-feature">
        <header className="page-intro">
          <p className="eyebrow">My business</p>
          <h1>Makaia Sportswear</h1>
          <p>
            I started Makaia in 2025. I design custom uniforms for schools and
            clubs and work directly with the manufacturers who make them.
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
          <h2>Working with a team</h2>
          <p>
            I ask the coach what the team needs and how many players are on the
            roster. I make a mockup so they can see the colors and logo
            placement before they approve the order. Then I confirm sizes and
            manage production.
          </p>
          <Link className="text-link" to="/portfolio/makaia-sportswear">
            See uniform designs
          </Link>
        </section>
        <section>
          <h2>Running the business</h2>
          <p>
            I negotiate prices and minimum orders with suppliers. I also built a{" "}
            <Link to="/ai-technology/makaia-crm">customer tracker</Link> to
            remind me when to follow up with a team, and{" "}
            <Link to="/ai-technology/makaia-commerce">online stores</Link> so
            families can order their own gear.
          </p>
          <Link className="text-link" to="/contact">
            Ask about uniforms
          </Link>
        </section>
      </div>
    </div>
  );
}
