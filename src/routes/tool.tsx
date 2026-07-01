import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { UploadZone } from "@/components/site/upload-zone";
import { History } from "@/components/site/history";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sparkles, Shield, Zap } from "lucide-react";

export const Route = createFileRoute("/tool")({
  head: () => ({
    meta: [
      { title: "Remove Background — SnapCut AI" },
      { name: "description", content: "Upload an image and remove its background instantly with AI. Free, fast, and beautifully simple." },
      { property: "og:title", content: "Remove Background — SnapCut AI" },
      { property: "og:description", content: "Drop an image and download a transparent PNG in seconds." },
      { property: "og:url", content: "/tool" },
    ],
    links: [{ rel: "canonical", href: "/tool" }],
  }),
  component: ToolPage,
});

function ToolPage() {
  const [activeTab, setActiveTab] = useState("upload");

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> AI background remover
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Drop an image. <span className="text-gradient-brand">Get a clean cutout.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            PNG, JPG, JPEG, or WEBP up to 12MB. Results appear right here.
          </p>
        </div>

        <div className="mt-10 rounded-[28px] border border-border bg-background/70 p-3 shadow-elegant backdrop-blur-xl sm:p-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="upload">Upload & Remove</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
            <TabsContent value="upload" className="mt-0">
              <UploadZone />
            </TabsContent>
            <TabsContent value="history" className="mt-0">
              <History />
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { i: Zap, t: "Fast", d: "Most images process in seconds." },
            { i: Sparkles, t: "Premium quality", d: "Crisp edges on hair and complex shapes." },
            { i: Shield, t: "Private", d: "Images aren't permanently stored." },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                <b.i className="h-4 w-4" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-foreground">{b.t}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Looking for plans? <Link to="/pricing" className="text-foreground underline-offset-4 hover:underline">See pricing</Link>.
        </p>
      </div>
    </section>
  );
}