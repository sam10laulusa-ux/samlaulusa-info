import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-start justify-center pt-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 font-display text-5xl font-light">Page not found</h1>
      <div className="mt-8">
        <Link to="/" className="solid-link">
          Go to homepage
        </Link>
      </div>
    </section>
  );
}
