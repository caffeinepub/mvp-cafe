import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Events", to: "/events" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-[3px] left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "navbar-glass shadow-lg" : "bg-espresso"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        <Link
          to="/"
          className="flex flex-col leading-none animate-float"
          data-ocid="nav.link"
        >
          <span className="font-serif text-gold text-xl md:text-2xl font-bold tracking-wider">
            MVP{" "}
            <span className="text-white font-normal text-sm md:text-base tracking-widest">
              CAFE
            </span>
          </span>
          <span
            className="font-script text-beige text-xs md:text-sm"
            style={{ lineHeight: 1.2 }}
          >
            Your Perfect Coffee Moment
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                data-ocid="nav.link"
                className={`font-sans text-sm font-medium transition-colors relative pb-1 ${
                  isActive ? "text-gold" : "text-white/80 hover:text-gold"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          className="md:hidden text-white p-2 min-h-[48px] min-w-[48px] flex items-center justify-center"
          onClick={() => setMobileOpen((v) => !v)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-espresso border-t border-white/10 animate-slide-down">
          {links.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                data-ocid="nav.link"
                className={`block px-6 py-4 font-sans text-sm font-medium border-b border-white/5 ${
                  isActive ? "text-gold" : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
