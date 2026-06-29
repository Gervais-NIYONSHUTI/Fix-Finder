import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Wrench } from "lucide-react";
import { Button } from "../ui/Button";

const navLinks = [
  { to: "/search", label: "Find a professional" },
  { to: "/become-verified", label: "Get verified" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-lg border-b border-border shadow-soft"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between" style={{ height: 72 }}>
        <Link to="/" className="flex items-center gap-2 group">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-white shadow-glow-primary group-hover:scale-105 transition-transform">
            <Wrench size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display font-bold text-lg text-ink">
            FixFinder<span className="text-primary"> Rwanda</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-[15px] font-medium transition-colors hover:text-primary ${
                location.pathname === link.to ? "text-primary" : "text-ink-soft"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/become-verified">
            <Button variant="outline" size="sm">
              List your service
            </Button>
          </Link>
          <Link to="/search">
            <Button variant="primary" size="sm">
              Search now
            </Button>
          </Link>
        </div>

        <button
          className="md:hidden p-2 -mr-2 text-ink rounded-lg hover:bg-slate-100 transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border px-5 py-5 flex flex-col gap-4 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-base font-medium text-ink-soft hover:text-primary py-1"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-2">
            <Link to="/become-verified">
              <Button variant="outline" fullWidth>
                List your service
              </Button>
            </Link>
            <Link to="/search">
              <Button variant="primary" fullWidth>
                Search now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
