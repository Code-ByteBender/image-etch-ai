import { Link } from "@tanstack/react-router";
import { Scissors, Twitter, Github, Linkedin, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand text-white shadow-elegant">
              <Scissors className="h-4 w-4" />
            </span>
            <span className="text-lg tracking-tight">SnapCut <span className="text-gradient-brand">AI</span></span>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            One-click AI background removal. Upload, preview, and download a
            transparent PNG in seconds — no editing skills required.
          </p>
          <div className="mt-5 flex gap-3 text-muted-foreground">
            <a href="#" aria-label="Twitter" className="rounded-md p-2 hover:bg-muted hover:text-foreground"><Twitter className="h-4 w-4" /></a>
            <a href="#" aria-label="GitHub" className="rounded-md p-2 hover:bg-muted hover:text-foreground"><Github className="h-4 w-4" /></a>
            <a href="#" aria-label="LinkedIn" className="rounded-md p-2 hover:bg-muted hover:text-foreground"><Linkedin className="h-4 w-4" /></a>
            <a href="mailto:hello@snapcut.ai" aria-label="Email" className="rounded-md p-2 hover:bg-muted hover:text-foreground"><Mail className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Product</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/tool" className="hover:text-foreground">Remove Background</Link></li>
            <li><Link to="/pricing" className="hover:text-foreground">Pricing</Link></li>
            <li><Link to="/faq" className="hover:text-foreground">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            <li><Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-foreground">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} SnapCut AI. All rights reserved.</p>
          <p>Crafted with precision pixels.</p>
        </div>
      </div>
    </footer>
  );
}