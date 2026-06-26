import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Sparkles, Zap, Shield, MousePointerClick, Wand2, Image as ImageIcon,
  CheckCircle2, ArrowRight, Star, ShoppingBag, Palette, GraduationCap,
  Camera, Megaphone, Building2, Rocket, Layers, Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { UploadZone } from "@/components/site/upload-zone";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SnapCut AI — Remove Image Background in One Click" },
      { name: "description", content: "Upload any image and let AI instantly remove the background. Download a transparent PNG in seconds — no Photoshop, no learning curve." },
      { property: "og:title", content: "SnapCut AI — Remove Image Background in One Click" },
      { property: "og:description", content: "AI-powered background removal. Free, fast, and beautifully simple." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-70" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 lg:pt-32">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Powered by next-gen AI cutout models
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl">
              Remove Image Background{" "}
              <span className="text-gradient-brand">in One Click.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg">
              Upload any image and let AI instantly remove the background with
              professional-quality results — no Photoshop, no learning curve.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="bg-gradient-brand text-primary-foreground shadow-elegant hover:opacity-95">
                <Link to="/tool"><ImageIcon className="mr-2 h-4 w-4" /> Upload Image</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#demo">See Demo <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Free to try • No signup required</p>
          </motion.div>

          {/* Upload card */}
          <motion.div
            id="demo"
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-14 max-w-4xl"
          >
            <div className="rounded-[28px] border border-border bg-background/70 p-3 shadow-elegant backdrop-blur-xl sm:p-4">
              <UploadZone />
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">How it works</h2>
            <p className="mt-4 text-muted-foreground">Three steps. Seconds, not minutes.</p>
          </motion.div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { i: "01", title: "Upload Image", desc: "Drag & drop or click to upload your photo.", icon: ImageIcon },
              { i: "02", title: "AI Removes Background", desc: "Our model isolates your subject with crisp edges.", icon: Wand2 },
              { i: "03", title: "Download PNG", desc: "Save a transparent PNG ready for any design.", icon: Sparkles },
            ].map((s, idx) => (
              <motion.div
                key={s.i}
                {...fadeUp}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-transform hover:-translate-y-1"
              >
                <div className="absolute -right-6 -top-6 text-7xl font-extrabold text-muted-foreground/10">{s.i}</div>
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-elegant">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Built for speed and quality</h2>
            <p className="mt-4 text-muted-foreground">The polish you expect, the simplicity you deserve.</p>
          </motion.div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: MousePointerClick, t: "One Click Processing", d: "Upload and you're done. No tools, no menus." },
              { icon: Wand2, t: "AI Powered", d: "State-of-the-art segmentation for crisp edges." },
              { icon: Zap, t: "Fast Results", d: "Most images process in just a few seconds." },
              { icon: Layers, t: "High Quality Cutouts", d: "Handles hair, fur, and tricky edges with ease." },
              { icon: Sparkles, t: "No Skills Required", d: "Designed for anyone — not just designers." },
              { icon: Shield, t: "Secure Processing", d: "Images aren't permanently stored on our servers." },
            ].map((b, i) => (
              <motion.div
                key={b.t}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-background p-6 shadow-soft"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{b.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Made for everyone</h2>
            <p className="mt-4 text-muted-foreground">From product photos to school projects.</p>
          </motion.div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: ShoppingBag, t: "E-commerce Sellers", d: "Clean product shots that convert." },
              { icon: Palette, t: "Designers", d: "Composable assets for any layout." },
              { icon: GraduationCap, t: "Students", d: "Polished projects without learning Photoshop." },
              { icon: Camera, t: "Content Creators", d: "Thumbnails and edits in seconds." },
              { icon: Megaphone, t: "Marketing Teams", d: "Ship campaigns faster with on-brand visuals." },
              { icon: Building2, t: "Small Businesses", d: "Professional imagery on any budget." },
            ].map((u, i) => (
              <motion.div
                key={u.t}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-elegant"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white shadow-elegant">
                  <u.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{u.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{u.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="relative overflow-hidden border-y border-border bg-card/40 py-24">
        <div className="absolute inset-0 bg-gradient-soft opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div {...fadeUp}>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Why <span className="text-gradient-brand">SnapCut AI?</span>
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                It's the fastest way to get a clean cutout — purpose-built for
                speed, quality, and an interface that gets out of your way.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Faster than Photoshop",
                  "Beginner friendly",
                  "100% browser-based",
                  "No installation required",
                  "Works on desktop & mobile",
                ].map((p) => (
                  <li key={p} className="flex items-center gap-3 text-foreground">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex gap-3">
                <Button asChild size="lg" className="bg-gradient-brand text-primary-foreground shadow-elegant hover:opacity-95">
                  <Link to="/tool">Try it free <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }}>
              <div className="relative mx-auto aspect-square w-full max-w-md">
                <div className="absolute inset-0 rounded-[40px] bg-gradient-brand blur-3xl opacity-30" />
                <div className="relative grid h-full w-full place-items-center rounded-[40px] border border-border bg-background/80 p-8 shadow-elegant backdrop-blur">
                  <div className="grid grid-cols-2 gap-4">
                    {[Rocket, Globe, Wand2, Zap].map((I, i) => (
                      <div key={i} className="grid h-24 w-24 place-items-center rounded-2xl border border-border bg-card text-primary shadow-soft">
                        <I className="h-8 w-8" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Loved by creators</h2>
            <p className="mt-4 text-muted-foreground">A few words from people who ship with SnapCut.</p>
          </motion.div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { n: "Maya Chen", c: "Indie Designer", q: "I cut my product-shoot workflow in half. The edges are clean even on hair and glass." },
              { n: "Daniel Ortiz", c: "Shopify Seller", q: "We push dozens of listings a week. SnapCut is the single tool I refuse to give up." },
              { n: "Aisha Rahman", c: "YouTube Creator", q: "Thumbnails in minutes, not hours. The before/after slider is so satisfying." },
            ].map((t, i) => (
              <motion.div
                key={t.n}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground">"{t.q}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-brand font-semibold text-white">{t.n[0]}</div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.n}</p>
                    <p className="text-xs text-muted-foreground">{t.c}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING preview */}
      <PricingSection />

      {/* FAQ */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Frequently asked</h2>
            <p className="mt-4 text-muted-foreground">Everything you need to know.</p>
          </motion.div>
          <motion.div {...fadeUp} className="mt-10">
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((f) => (
                <AccordionItem key={f.q} value={f.q}>
                  <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl border border-border bg-gradient-brand p-10 text-center shadow-elegant sm:p-16"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_50%)]" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Get a clean cutout in seconds
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/80">
                Drop an image and watch the background disappear. It's free to try.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                  <Link to="/tool">Start now <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export const FAQ_ITEMS = [
  { q: "Is SnapCut AI free?", a: "Yes — you can remove backgrounds on the free plan with no signup. Paid plans unlock higher volume and full-resolution exports." },
  { q: "What file types are supported?", a: "PNG, JPG, JPEG, and WEBP up to 12MB per image." },
  { q: "Do you store my images?", a: "No. Images are processed on the fly and are not permanently stored on our servers." },
  { q: "How accurate is the cutout?", a: "Our model handles complex edges — hair, fur, transparent objects — with high precision. Results vary by image quality." },
  { q: "Can I use the images commercially?", a: "Yes. You retain all rights to your uploads and outputs." },
  { q: "Does it work on mobile?", a: "Absolutely. SnapCut is fully responsive and works in any modern browser." },
] as const;

export function PricingSection() {
  const plans = [
    {
      name: "Free", price: "$0", per: "forever",
      desc: "Try it out, no signup required.",
      features: ["10 images / month", "Standard resolution", "PNG export", "Community support"],
      cta: "Get started", highlight: false,
    },
    {
      name: "Pro", price: "$12", per: "/month",
      desc: "For creators who ship every day.",
      features: ["500 images / month", "Full HD resolution", "Priority processing", "Email support", "Batch upload"],
      cta: "Start Pro", highlight: true,
    },
    {
      name: "Business", price: "$49", per: "/month",
      desc: "For teams and agencies.",
      features: ["Unlimited images", "4K resolution", "API access", "Team seats", "Dedicated support"],
      cta: "Contact sales", highlight: false,
    },
  ];
  return (
    <section className="border-y border-border bg-card/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Simple pricing</h2>
          <p className="mt-4 text-muted-foreground">Free to start. Upgrade when you scale.</p>
        </motion.div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative flex flex-col rounded-3xl border p-8 shadow-soft ${
                p.highlight
                  ? "border-transparent bg-gradient-brand text-white shadow-elegant"
                  : "border-border bg-background text-foreground"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">
                  Most popular
                </span>
              )}
              <h3 className={`text-lg font-semibold ${p.highlight ? "text-white" : "text-foreground"}`}>{p.name}</h3>
              <p className={`mt-1 text-sm ${p.highlight ? "text-white/80" : "text-muted-foreground"}`}>{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold tracking-tight">{p.price}</span>
                <span className={p.highlight ? "text-white/80" : "text-muted-foreground"}>{p.per}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2 className={`h-4 w-4 ${p.highlight ? "text-white" : "text-success"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                {p.highlight ? (
                  <Button asChild size="lg" className="w-full bg-white text-primary hover:bg-white/90">
                    <Link to="/tool">{p.cta}</Link>
                  </Button>
                ) : (
                  <Button asChild size="lg" variant="outline" className="w-full">
                    <Link to="/tool">{p.cta}</Link>
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
