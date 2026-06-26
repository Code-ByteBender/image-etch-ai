import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — SnapCut AI" },
      { name: "description", content: "Get in touch with the SnapCut AI team." },
      { property: "og:title", content: "Contact — SnapCut AI" },
      { property: "og:description", content: "We'd love to hear from you." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
      <div className="relative mx-auto grid max-w-5xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let's <span className="text-gradient-brand">talk</span>
          </h1>
          <p className="mt-4 text-muted-foreground">
            Questions, feedback, partnerships — drop us a line and we'll reply within
            one business day.
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><Mail className="h-4 w-4" /></div>
              <div>
                <p className="text-sm font-medium text-foreground">Email</p>
                <a href="mailto:hello@snapcut.ai" className="text-sm text-muted-foreground hover:text-foreground">hello@snapcut.ai</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><MessageSquare className="h-4 w-4" /></div>
              <div>
                <p className="text-sm font-medium text-foreground">Support</p>
                <p className="text-sm text-muted-foreground">Mon–Fri, 9am–6pm</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSending(true);
            setTimeout(() => {
              setSending(false);
              toast.success("Message sent — we'll be in touch!");
              (e.target as HTMLFormElement).reset();
            }, 700);
          }}
          className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft"
        >
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" name="email" required className="mt-1.5" />
          </div>
          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" rows={5} required className="mt-1.5" />
          </div>
          <Button type="submit" disabled={sending} className="w-full bg-gradient-brand text-primary-foreground shadow-elegant hover:opacity-95">
            <Send className="mr-2 h-4 w-4" />
            {sending ? "Sending…" : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  );
}