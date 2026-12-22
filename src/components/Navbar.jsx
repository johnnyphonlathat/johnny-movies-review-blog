import { Menu as MenuIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Reviews", href: "/#latest-articles-heading" },
  { label: "About", href: "/#about" },
];

const navLinkClassName =
  "text-hero-foreground no-underline transition-colors hover:text-hero-red";

export default function NavBar() {
  return (
    <nav className="flex items-center justify-between gap-5 rounded-[15px] border border-hero-border bg-hero-panel px-6 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.22)] sm:px-10">
      <div>
        <h1 className="text-[28px] font-bold tracking-tight text-hero-red">Reel Notes</h1>
        <p className="text-hero-muted">Thoughtful film reviews, one frame at a time</p>
      </div>

      <div className="hidden flex-wrap gap-x-6 gap-y-3 md:flex">
        {navLinks.map(({ label, href }) => (
          <a key={label} className={navLinkClassName} href={href}>
            {label}
          </a>
        ))}
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-hero-foreground transition-colors hover:bg-hero-blue/15 hover:text-hero-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-blue md:hidden"
          aria-label="Open navigation menu"
        >
          <MenuIcon aria-hidden="true" className="size-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-40">
          {navLinks.map(({ label, href }) => (
            <DropdownMenuLinkItem
              key={label}
              href={href}
              className={navLinkClassName}
            >
              {label}
            </DropdownMenuLinkItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}