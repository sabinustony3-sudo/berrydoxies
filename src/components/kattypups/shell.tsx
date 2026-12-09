import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Heart, Menu, X, PawPrint, ArrowUpRight, ArrowUp, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FavoritesProvider, useFavorites } from "./favorites";
import { images } from "@/lib/images";
const nav = [
  ["/", "Home"],
  ["/puppies", "Our Puppies"],
  ["/about", "About Us"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;
function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Berry's Doxies home">
      {images.logo ? (
        <img src={images.logo} alt="Berry's Doxies" />
      ) : (
        <>
          <PawPrint strokeWidth={1.4} />
          <span>
            Berry's Doxies<small>LITTLE PAWS. BIG LOVE.</small>
          </span>
        </>
      )}
    </Link>
  );
}
function Header() {
  const { ids } = useFavorites();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [dark, setDark] = useState<boolean>(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const saved = localStorage.getItem("kattypups-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved ? saved === "dark" : prefersDark;
    setDark(initial);
    if (initial) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("kattypups-theme", next ? "dark" : "light");
    if (next) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="site-header">
      <div className="header-top container">
        <span className="header-note">A little companion. A lifetime of love.</span>
        <Brand />
        <div className="header-actions">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/saved" aria-label={`Saved puppies, ${ids.length}`} title="Saved puppies">
              <Heart />
              <span className="favorite-count">{ids.length}</span>
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
          >
            {dark ? <Sun /> : <Moon />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <nav
        id="main-navigation"
        className={`main-nav ${open ? "nav-open" : ""}`}
        aria-label="Main navigation"
      >
        {nav.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            activeProps={{ className: "nav-active" }}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
function Footer() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 700);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Brand />
            <p>
              Little legs, big personalities.
              <br />A place to find your little companion.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link to="/puppies">Our Puppies</Link>
            <Link to="/saved">Saved Puppies</Link>
            <Link to="/about">Our Story</Link>
          </div>
          <div>
            <h4>Let’s connect</h4>
            <Link to="/contact">
              Get in touch <ArrowUpRight size={14} />
            </Link>
            <Link to="/faq">Your questions, answered</Link>
            <span className="text-muted-foreground">Contact details coming soon</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2017 Berry's Doxies</span>
          <span>Made with a little love.</span>
        </div>
      </footer>
      {visible ? (
        <Button
          className="back-top"
          variant="outline"
          size="icon"
          aria-label="Back to top"
          title="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            })
          }
        >
          <ArrowUp />
        </Button>
      ) : null}
    </>
  );
}
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <FavoritesProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </FavoritesProvider>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-heading">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function SampleNotice() {
  return null;
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Berry's Doxies` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Berry's Doxies` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
