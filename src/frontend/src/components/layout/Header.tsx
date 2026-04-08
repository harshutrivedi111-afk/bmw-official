import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "@tanstack/react-router";
import { Menu, User, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Models", to: "/" },
  { label: "Configure", to: "/models/1" },
  { label: "Book", to: "/booking" },
  { label: "My Bookings", to: "/bookings" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, isLoading, login, logout, principalId } = useAuth();

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-elevated"
      data-ocid="header"
    >
      <div className="max-w-screen-2xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-elevated transition-smooth group-hover:scale-105">
            <span className="font-display font-bold text-primary-foreground text-sm tracking-wider">
              BMW
            </span>
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-bold text-foreground text-sm tracking-[0.2em] uppercase">
              BMW
            </span>
            <span className="text-muted-foreground text-[10px] tracking-[0.15em] uppercase">
              Official
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" data-ocid="nav-main">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="px-4 py-2 text-sm font-body font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 tracking-wide uppercase text-trim"
              activeProps={{ className: "text-primary" }}
              data-ocid={`nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Auth + Mobile */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded text-xs text-muted-foreground font-mono">
                <User size={12} />
                <span className="truncate max-w-[120px]">
                  {principalId?.slice(0, 10)}...
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                data-ocid="btn-logout"
                className="text-xs uppercase tracking-wider"
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isLoading}
              data-ocid="btn-login"
              className="hidden md:flex text-xs uppercase tracking-wider bg-primary hover:bg-primary/90"
            >
              {isLoading ? "Connecting..." : "Sign In"}
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-border bg-card px-6 py-4 flex flex-col gap-3"
          data-ocid="nav-mobile"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
              onClick={() => setMobileOpen(false)}
              data-ocid={`nav-mobile-${link.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-border">
            {isAuthenticated ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="w-full text-xs uppercase tracking-wider"
              >
                Sign Out
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={() => {
                  login();
                  setMobileOpen(false);
                }}
                className="w-full text-xs uppercase tracking-wider bg-primary hover:bg-primary/90"
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
