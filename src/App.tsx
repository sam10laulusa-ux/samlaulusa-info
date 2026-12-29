import { useEffect } from "react";
import { footballPath } from "./data/ai";
import { pageMeta, canonicalUrl } from "./data/seo";
import { Routes, Route, Navigate, useParams, useLocation } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Work from "./pages/Work";
import CaseStudy from "./pages/CaseStudy";
import Experience from "./pages/Experience";
import Business from "./pages/Business";
import Technology, { AICaseStudy } from "./pages/Technology";
import Resume from "./pages/Resume";
import PrintResume from "./pages/PrintResume";
import Contact from "./pages/Contact";
import Journal from "./pages/Journal";
import Photography from "./pages/Photography";
import NotFound from "./pages/NotFound";

function LegacyWork() {
  const { slug } = useParams();
  return <Navigate to={`/portfolio/${slug}`} replace />;
}

export default function App() {
  const { pathname: rawPath, hash, search } = useLocation();
  const pathname = rawPath.replace(/\/+$/, "") || "/";
  useEffect(() => {
    if (hash === "#work" && pathname === "/") {
      document.getElementById("work")?.scrollIntoView();
    } else if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    const m = pageMeta(pathname);
    document.title = m.title;
    let robots = document.querySelector('meta[name="robots"]');
    if (pathname === "/journal" || pathname === "/resume/print") {
      if (!robots) {
        robots = document.createElement("meta");
        robots.setAttribute("name", "robots");
        document.head.append(robots);
      }
      robots.setAttribute("content", "noindex");
    } else {
      robots?.remove();
    }
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", m.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonicalUrl(pathname));
    for (const key of ["title", "description", "url"])
      document
        .querySelector(`meta[property="og:${key}"]`)
        ?.setAttribute(
          "content",
          key === "url"
            ? canonicalUrl(pathname)
            : m[key as "title" | "description"],
        );
  }, [pathname, hash]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Work />} />
        <Route path="/portfolio/:slug" element={<CaseStudy />} />
        <Route path="/work" element={<Navigate to="/portfolio" replace />} />
        <Route path="/work/:slug" element={<LegacyWork />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/ventures" element={<Navigate to="/business" replace />} />
        <Route path="/business" element={<Business />} />
        <Route path="/design" element={<Work />} />
        <Route path="/ai-technology" element={<Technology />} />
        <Route
          path="/ai-technology/gridiron"
          element={
            <Navigate replace to={{ pathname: footballPath, search, hash }} />
          }
        />
        <Route path="/ai-technology/:slug" element={<AICaseStudy />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/photography" element={<Photography />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/resume/print" element={<PrintResume />} />
    </Routes>
  );
}
