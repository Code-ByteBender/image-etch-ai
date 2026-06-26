import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Heart, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SnapCut AI" },
      { name: "description", content: "We're building the simplest, most beautiful AI image tools on the web." },
      { property: "og:title", content: "About — SnapCut AI" },
      { property: "og:description", content: "Our story and mission behind SnapCut AI." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
      <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Premium AI tools, <span className="text-gradient-brand">made simple.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            SnapCut AI began with one question: why does background removal still
            take so long? We set out to make it instant, beautiful, and accessible
            to anyone — regardless of design skill.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { i: Target, t: "Mission", d: "Make pro-grade image editing instant for everyone." },
            { i: Heart, t: "Values", d: "Simplicity, speed, and respect for your privacy." },
            { i: Sparkles, t: "Craft", d: "Obsessive attention to UI polish and edge quality." },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-white shadow-elegant">
                <b.i className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{b.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>

        <div className="prose prose-neutral mt-16 max-w-none text-foreground">
          <h2 className="text-2xl font-bold">Our story</h2>
          <p className="text-muted-foreground">
            We're a small team obsessed with making the web feel premium. Born from
            countless hours wrestling with Photoshop and clunky online tools, SnapCut AI
            distills the entire background-removal workflow into a single drop.
            No menus. No layers. Just a clean cutout, ready to download.
          </p>
          <h2 className="mt-10 text-2xl font-bold">What's next</h2>
          <p className="text-muted-foreground">
            One-click background removal is the first chapter. We're working on
            magic erase, upscale, and AI relight — all designed to feel as
            effortless as SnapCut today.
          </p>
        </div>
      </div>
    </section>
  );
}