import { Link } from "react-router";
import { football, footballPath } from "@/data/ai";
import { makaiaFounded, person, shortBio } from "@/data/content";

export default function About() {
  return (
    <div className="container-x page-shell">
      <div className="grid grid-cols-[minmax(0,9rem)_1fr] items-center gap-6 lg:grid-cols-[1fr_1.6fr] lg:items-start lg:gap-x-20">
        <img
          src="/assets/portrait.jpg"
          alt={person.name}
          className="aspect-square w-full object-cover lg:row-span-2 lg:aspect-[3/4]"
        />
        <header>
          <p className="eyebrow">About</p>
          <h1 className="mt-3 text-4xl md:text-6xl">{person.name}</h1>
        </header>

        <div className="col-span-full max-w-2xl lg:col-span-1">
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
            <p>
              I’m based in {person.location}, where most of my time goes into
              growing <Link to="/business">Makaia Sportswear</Link>. I started
              the business in {makaiaFounded} to design and supply uniforms for
              schools and clubs.
            </p>
            <p>
              Rugby is a big part of my design work. I serve on the board of{" "}
              <Link to="/portfolio/utah-rugby-league">Utah Rugby League</Link>{" "}
              and lead its marketing. I designed the league shield and several
              club badges. I also run the league’s social accounts and the Lehi
              Raiders’ Instagram.
            </p>
            <p>
              I studied communications at Ensign College. Working as a paralegal
              and later managing homeowners’ associations taught me how much
              people count on a clear answer and a timely follow-up.
            </p>
            <p>
              That’s one reason I built{" "}
              <Link to="/ai-technology/makaia-crm">Makaia CRM</Link>. When a
              coach gets back in touch, I want our last conversation right there
              with the team’s details. I used AI to help write the code, and I’m
              interested in helping other small business owners learn to build
              and maintain tools of their own.
            </p>
            <p>
              Football gives me a different reason to write software. I started{" "}
              <Link to={footballPath}>{football.title}</Link> because I wanted
              to pick the stats that go on each axis of a chart and see where
              each player lands.
            </p>
            <p>
              I’m starting a few small programming projects of my own to explore
              electronics and cybersecurity. Away from the screen, I take my
              camera along on <Link to="/photography">family outings</Link>.
            </p>
          </div>
          <details className="mt-10 border-y border-border py-5">
            <summary className="cursor-pointer">Short bio</summary>
            <p className="mt-4 select-all text-muted-foreground">{shortBio}</p>
          </details>
        </div>
      </div>
    </div>
  );
}
