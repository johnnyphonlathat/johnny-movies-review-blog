import { Mail, User, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[15px] border border-hero-border bg-hero-panel px-6 py-5 text-hero-muted sm:flex-row sm:px-10">
      <div className="flex items-center gap-5">
        <span className="text-hero-foreground">Get in touch</span>
        <a className="text-hero-red transition-colors hover:text-hero-gold" href="https://linkedin.com" aria-label="LinkedIn"><Mail size={18} /></a>
        <a className="text-hero-blue transition-colors hover:text-hero-gold" href="https://github.com" aria-label="GitHub"><User size={18} /></a>
        <a className="text-hero-gold transition-colors hover:text-hero-red" href="https://google.com" aria-label="Google"><Globe size={18} /></a>
      </div>
      <a href="#" className="text-hero-foreground no-underline transition-colors hover:text-hero-red">Home page</a>
    </footer>
  );
}