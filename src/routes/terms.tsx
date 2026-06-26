import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — SnapCut AI" },
      { name: "description", content: "Terms governing the use of SnapCut AI." },
      { property: "og:title", content: "Terms of Service — SnapCut AI" },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Terms of Service</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: today</p>
      <div className="mt-10 space-y-6 text-muted-foreground">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Acceptance</h2>
          <p className="mt-2">By using SnapCut AI, you agree to these terms.</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Use of Service</h2>
          <p className="mt-2">You may use SnapCut AI for personal and commercial projects. You may not upload content you don't have rights to, or use the service to violate applicable laws.</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Ownership</h2>
          <p className="mt-2">You retain all rights to images you upload and outputs you generate.</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Liability</h2>
          <p className="mt-2">SnapCut AI is provided "as is" without warranties of any kind.</p>
        </div>
      </div>
    </section>
  );
}