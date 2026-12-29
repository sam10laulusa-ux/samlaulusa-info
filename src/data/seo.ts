import { projects, shortBio } from "./content";
import { aiProjects, football } from "./ai";

type Metadata = { title: string; description: string };
const pages: Record<string, Metadata> = {
  "/": {
    title: "Sam Laulusa | Founder and Owner of Makaia Sportswear",
    description: `Sam Laulusa owns Makaia Sportswear and oversees custom uniform production. See his work and try ${football.title}, his football stats app.`,
  },
  "/ai-technology": {
    title: "Software projects",
    description: `See how Sam uses AI to help build software for Makaia Sportswear and try the interactive passing chart from ${football.title}.`,
  },
  "/business": {
    title: "Running Makaia Sportswear",
    description:
      "Sam founded Makaia Sportswear in 2025. Learn how he works with teams and manufacturers on custom uniforms.",
  },
  "/design": {
    title: "Sports design",
    description:
      "Browse team uniforms designed for Makaia Sportswear and logos and match graphics for Utah Rugby League.",
  },
  "/photography": {
    title: "Photography",
    description:
      "A gallery of Sam Laulusa’s family portraits, event photography and outdoor photographs.",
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
      "Browse Sam’s work, including custom rugby kits, software for small businesses and an interactive football stats demo.",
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
