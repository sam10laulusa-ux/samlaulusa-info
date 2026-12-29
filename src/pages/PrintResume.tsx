import { Link } from "react-router";
import { ResumeContent } from "./Resume";

export default function PrintResume() {
  return (
    <main className="print-page min-h-screen bg-white text-black print:min-h-0">
      <div className="no-print mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 border-b border-border px-6 py-4">
        <Link className="underline underline-offset-4" to="/resume">
          Back to résumé
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="bg-black px-5 py-2 text-white"
        >
          Print or save as PDF
        </button>
      </div>
      <ResumeContent />
    </main>
  );
}
