import { makaiaFounded, projects, shortBio } from "./content";
import { aiProjects, football } from "./ai";

type Metadata = { title: string; description: string };
const pages: Record<string, Metadata> = {
  "/": {
    title: "Sam Laulusa | Founder and Owner of Makaia Sportswear",
    description: `Sam Laulusa designs and supplies uniforms through Makaia Sportswear. Explore how he uses AI in his business and try ${football.title}, his football stats project.`,
  },
  "/ai-technology": {
    title: "Technology projects",
    description: `Sam’s work with AI and programming includes tools for Makaia and ${football.title}. He’s also exploring electronics and cybersecurity through personal projects.`,
  },
  "/business": {
    title: "Running Makaia Sportswear",
    description: `Sam founded Makaia Sportswear in ${makaiaFounded} to design and supply uniforms for schools and clubs. See how he works with coaches on designs and team orders.`,
  },
  "/design": {
    title: "Sports design",
    description:
      "Sam’s sports design work includes custom uniforms for Makaia Sportswear and club badges and match announcements for Utah Rugby League.",
  },
  "/photography": {
    title: "Photography",
    description:
      "Sam Laulusa’s family portraits and event photographs, including an autumn series shot in the last light of the day.",
  },
  "/about": { title: "About", description: shortBio },
  "/contact": {
    title: "Contact",
    description:
      "Email Sam Laulusa or send a message about team apparel, a project or a job opportunity.",
  },
  "/portfolio": {
    title: "All projects",
    description:
      "Explore Sam Laulusa’s work in sports design and photography, along with the software he’s built for Makaia and his football stats project.",
  },
  "/experience": {
    title: "Work history",
    description:
      "Sam’s work at Makaia Sportswear and Utah Rugby League, with earlier roles in community management and legal support.",
  },
  "/resume": {
    title: "Résumé",
    description:
      "Sam Laulusa’s employment history and education. Open the printable résumé to save a PDF.",
  },
  "/resume/print": {
    title: "Printable résumé",
    description: "Print Sam Laulusa’s résumé or save a PDF.",
  },
  "/journal": { title: "Journal", description: "Sam Laulusa’s journal." },
};
for (const p of projects)
  pages[`/portfolio/${p.slug}`] = { title: p.title, description: p.summary };
for (const p of aiProjects)
  pages[`/ai-technology/${p.slug}`] = {
    title:
      p.slug === football.slug
        ? `${p.title} · NFL and college football stats`
        : p.title,
    description: p.summary,
  };

export const routes = Object.keys(pages);

export function canonicalUrl(path: string) {
  return "https://samlaulusa.info" + path.replace(/\/+$/, "") + "/";
}

export function pageMeta(path: string): Metadata {
  const key = path.replace(/\/+$/, "") || "/";
  const page = pages[key];
  if (!page)
    return {
      title: "Page not found | Sam Laulusa",
      description: "Return to Sam Laulusa’s portfolio.",
    };
  return key === "/" ? page : { ...page, title: `${page.title} | Sam Laulusa` };
}
