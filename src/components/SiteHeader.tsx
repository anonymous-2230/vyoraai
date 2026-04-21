import { Link } from "@tanstack/react-router";
import vyoraLogo from "@/assets/vyora-logo.png";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { to: "/", label: "Origin" },
  { to: "/about", label: "About" },
  { to: "/minds", label: "Minds" },
  { to: "/creations", label: "Creations" },
  { to: "/vision", label: "Vision" },
  { to: "/pulse", label: "Pulse" },
  { to: "/connect", label: "Connect" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 ${
          scrolled ? "glass-strong rounded-2xl shadow-card" : ""
        } transition-all duration-300`}
      >
        {/* Left nav (desktop) */}
        <nav className="hidden lg:flex items-center gap-6 flex-1">
          {NAV.slice(0, 3).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-primary" }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Center logo */}
        <Link
          to="/"
          className="flex items-center justify-center gap-2 px-4 py-2 group"
        >
          <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden border border-white/20 shadow-[0_0_16px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.15)]" style={{ background: "linear-gradient(145deg, #1a1a2e 0%, #16213e 40%, #0f3460 70%, #1a1a2e 100%)" }}>
            <img src={vyoraLogo} alt="Vyora.AI Logo" className="h-7 w-7 object-contain drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]" />
          </span>
          <span className="text-lg sm:text-xl font-bold tracking-tight">
            <span className="gradient-text">VYORA</span>
            <span className="text-foreground">.AI</span>
          </span>
        </Link>

        {/* Right nav (desktop) */}
        <nav className="hidden lg:flex items-center gap-6 flex-1 justify-end">
          {NAV.slice(3).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-primary" }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile actions */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card/50"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="lg:hidden mx-4 mt-2 glass-strong rounded-2xl p-4 shadow-card animate-fade-in">
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeProps={{ className: "bg-primary/10 text-primary" }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
