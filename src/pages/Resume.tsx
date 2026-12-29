import { Link } from "react-router";
import { education, experience, person, software } from "@/data/content";

export function ResumeContent() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-12 print:max-w-none print:p-0 print:text-sm print:leading-snug print:text-black">
      <header>
        <h1 className="text-4xl md:text-5xl print:text-3xl">{person.name}</h1>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 print:mt-2 print:gap-x-4">
          <span>{person.location}</span>
          <a
            href={`mailto:${person.email}`}
            className="underline underline-offset-4"
          >
            {person.email}
          </a>
          <a
            href="https://samlaulusa.info/"
            className="underline underline-offset-4"
          >
            samlaulusa.info
          </a>
        </div>
      </header>

      <section className="mt-10 print:mt-5">
        <h2 className="border-b border-current pb-2 text-2xl print:text-lg">
          Experience
        </h2>
        <div className="mt-6 space-y-7 print:mt-3 print:space-y-3">
          {experience.map(({ org, role, dates, location, summary }) => (
            <div key={org} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight print:text-base">
                  {role}
                </h3>
                <p className="text-sm">{dates}</p>
              </div>
              <p className="mt-1 font-medium print:mt-0">
                {org}
                {location && ` · ${location}`}
              </p>
              <p className="mt-2 text-muted-foreground print:mt-1 print:text-black">
                {summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 break-inside-avoid print:mt-4">
        <h2 className="border-b border-current pb-2 text-2xl print:text-lg">
          Education
        </h2>
        <p className="mt-3 print:mt-1">
          {education.subject} · {education.school}
        </p>
      </section>

      <section className="mt-10 break-inside-avoid print:mt-4">
        <h2 className="border-b border-current pb-2 text-2xl print:text-lg">
          Software and interests
        </h2>
        <p className="mt-3 print:mt-1">{software.join(", ")}</p>
        <p className="mt-2 print:mt-1">
          <strong className="font-medium">Technical interests</strong>
          {" · "}Electronics, programming, cybersecurity and practical uses of
          AI
        </p>
      </section>
    </article>
  );
}

export default function Resume() {
  return (
    <>
      <div className="no-print mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 pt-12">
        <p className="eyebrow">Résumé</p>
        <Link className="text-link" to="/resume/print">
          Print or save as PDF
        </Link>
      </div>
      <ResumeContent />
    </>
  );
}
