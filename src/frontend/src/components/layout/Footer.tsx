import { Link } from "@tanstack/react-router";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-screen-2xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="font-display font-bold text-primary-foreground text-xs">
                  BMW
                </span>
              </div>
              <span className="font-display font-bold text-foreground tracking-widest text-sm uppercase">
                BMW
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Sheer Driving Pleasure. The ultimate driving experience since
              1916.
            </p>
          </div>

          {/* Models */}
          <div>
            <h4 className="text-trim text-foreground mb-4">Models</h4>
            <ul className="space-y-2">
              {["3 Series", "5 Series", "X3", "X5", "M3", "M5", "iX", "i4"].map(
                (model) => (
                  <li key={model}>
                    <Link
                      to="/"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      BMW {model}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-trim text-foreground mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                "Configure",
                "Book a Test Drive",
                "My Bookings",
                "Finance",
                "Trade-In",
                "Accessories",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/booking"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-trim text-foreground mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>BMW Customer Service</li>
              <li>Mon–Fri: 8:00 – 18:00</li>
              <li className="pt-2 text-primary hover:text-primary/80 cursor-pointer transition-colors">
                1800-BMW-CONNECT
              </li>
              <li className="text-primary hover:text-primary/80 cursor-pointer transition-colors">
                bmw.support@bmw.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-muted-foreground">
            © {year} BMW AG. All rights reserved. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Legal Notice", "Cookie Settings"].map(
              (item) => (
                <span
                  key={item}
                  className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                >
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
