import { Link } from "react-router";
import { football, footballPath } from "@/data/ai";
import { person, shortBio } from "@/data/content";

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
              I live in {person.location}. I started{" "}
              <Link to="/business">Makaia Sportswear</Link> in 2025. When a team
              orders jerseys, I’m the one who draws up the design and talks to
              the manufacturer about pricing.
            </p>
            <p>
              I wanted to look up a team and see where we left off. I used
              Codex, an AI coding assistant, to help build{" "}
              <Link to="/ai-technology/makaia-crm">Makaia CRM</Link>. It keeps
              my notes and reminders with the team’s contact details. I decide
              how it should work and test the changes myself.
            </p>
            <p>
              I’m also on the board of{" "}
              <Link to="/portfolio/utah-rugby-league">Utah Rugby League</Link>.
              I designed the league and club logos, and I run social media for
              the league and the Lehi Raiders.
            </p>
            <p>
              I studied communications at Ensign College. I’ve worked as a
              paralegal and managed homeowners’ associations in Utah.{" "}
              <Link to="/experience">See my work history</Link>
            </p>
            <p>
              For fun, I take <Link to="/photography">photos</Link> and follow
              football. I made <Link to={footballPath}>{football.title}</Link>{" "}
              so I could compare NFL and college quarterbacks and see which
              plays accounted for their passing yards.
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
