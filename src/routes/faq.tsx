import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ_ITEMS } from "./index";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — SnapCut AI" },
      { name: "description", content: "Answers to common questions about SnapCut AI." },
      { property: "og:title", content: "FAQ — SnapCut AI" },
      { property: "og:description", content: "Pricing, privacy, formats, and more." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
      <div className="relative mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Frequently <span className="text-gradient-brand">asked</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Can't find what you're looking for? Reach us on the contact page.
          </p>
        </div>
        <div className="mt-12">
          <Accordion type="single" collapsible>
            {FAQ_ITEMS.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}