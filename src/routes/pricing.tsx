import { createFileRoute } from "@tanstack/react-router";
import { PricingSection } from "./index";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — SnapCut AI" },
      { name: "description", content: "Simple, transparent pricing. Start free and upgrade when you scale." },
      { property: "og:title", content: "Pricing — SnapCut AI" },
      { property: "og:description", content: "Free, Pro, and Business plans for every workflow." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Pricing that <span className="text-gradient-brand">scales with you</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Start free. Upgrade when you need more. No hidden fees.
          </p>
        </div>
      </section>
      <PricingSection />
    </>
  );
}