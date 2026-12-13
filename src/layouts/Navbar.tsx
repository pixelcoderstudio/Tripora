import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Menu, Moon, Sun, X } from "lucide-react";
import { site } from "../data/site";
import { tours } from "../data/tours";
import { useTripora } from "../hooks/TriporaContext";
import { ArrowUpRightIcon, Dialog, Logo } from "../components/ui";
import { SaveButton } from "../components/cards";
import { money } from "../utils/format";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTripora();
  return (
    <button
      className="icon-button theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      {theme === "light" ? (
        <Sun size={19} strokeWidth={1.5} />
      ) : (
        <Moon size={19} strokeWidth={1.5} />
      )}
    </button>
  );
}

export function Navbar() {
  const location = useLocation();
  const { saved } = useTripora();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  useEffect(() => {
    setMobileOpen(false);
    setSavedOpen(false);
  }, [location.pathname, location.search]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const savedTours = tours.filter((tour) => saved.includes(tour.id));
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" aria-label="Tripora homepage">
            <Logo />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {site.navigation.map((item) => (
              <NavLink end={item.to === "/"} to={item.to} key={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <ThemeToggle />
            <button
              className="icon-button saved-trigger"
              aria-label={`Open saved trips, ${savedTours.length} saved`}
              onClick={() => setSavedOpen(true)}
            >
              <Heart size={19} strokeWidth={1.5} />
              {savedTours.length > 0 && <span>{savedTours.length}</span>}
            </button>
            <Link to="/tours" className="button button-primary nav-cta">
              Plan your trip
              <ArrowUpRightIcon size={16} />
            </Link>
            <button
              className="icon-button mobile-menu-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {site.navigation.map((item) => (
                <NavLink
                  end={item.to === "/"}
                  to={item.to}
                  key={item.to}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                  <ArrowUpRightIcon size={18} />
                </NavLink>
              ))}
              <Link to="/faq" onClick={() => setMobileOpen(false)}>
                A little helpful advice
                <ArrowUpRightIcon size={18} />
              </Link>
              <Link to="/tours" className="button button-primary">
                Plan your trip
                <ArrowRight size={17} />
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      {savedOpen && (
        <Dialog
          title="Your saved journeys"
          className="saved-dialog"
          onClose={() => setSavedOpen(false)}
        >
          <span className="eyebrow">Keep a little wanderlust</span>
          <h2>Your saved journeys.</h2>
          <p className="muted">Somewhere beautiful to come back to.</p>
          {savedTours.length ? (
            <div className="saved-list">
              {savedTours.map((tour) => (
                <article key={tour.id}>
                  <Link to={`/tours/${tour.id}`} onClick={() => setSavedOpen(false)}>
                    <img src={tour.image} alt={tour.destination} />
                    <div>
                      <span>{tour.destination}</span>
                      <h3>{tour.name}</h3>
                      <small>
                        {tour.duration} days <span>/</span> From {money(tour.price)}
                      </small>
                    </div>
                  </Link>
                  <SaveButton tourId={tour.id} />
                </article>
              ))}
            </div>
          ) : (
            <div className="saved-empty">
              <Heart size={36} strokeWidth={1} />
              <h3>Your next story is out there.</h3>
              <p>Tap the heart on a journey to keep it here for later. No account needed.</p>
            </div>
          )}
          <Link
            className="button button-primary full-width"
            to="/tours"
            onClick={() => setSavedOpen(false)}
          >
            Discover more journeys
            <ArrowRight size={17} />
          </Link>
          <small className="saved-note">
            Saved on this device only. No account or personal information required.
          </small>
        </Dialog>
      )}
    </>
  );
}
