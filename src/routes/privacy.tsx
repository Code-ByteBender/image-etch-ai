import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — SnapCut AI" },
      { name: "description", content: "How SnapCut AI handles your data and images." },
      { property: "og:title", content: "Privacy Policy — SnapCut AI" },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-muted-foreground">Last updated: today</p>
      <div className="mt-10 space-y-6 text-muted-foreground">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Overview</h2>
          <p className="mt-2">SnapCut AI is designed with privacy in mind. Uploaded images are processed in real-time and are not permanently stored on our servers.</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">What we collect</h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>The image you upload (transient, processed and discarded)</li>
            <li>Basic usage analytics (page views, errors)</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">What we don't do</h2>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>Sell or share your data with third parties</li>
            <li>Use your images to train models</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Contact</h2>
          <p className="mt-2">For privacy questions, email hello@snapcut.ai.</p>
        </div>
      </div>
    </section>
  );
}