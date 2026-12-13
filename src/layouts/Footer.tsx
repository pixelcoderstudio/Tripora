import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, Camera as Instagram } from "lucide-react";
import { site } from "../data/site";
import { ArrowUpRightIcon, Dialog, Logo } from "../components/ui";

export function Footer() {
  const [legal, setLegal] = useState<"privacy" | "terms" | null>(null);
  return (
    <footer className="site-footer">
      <h2 className="sr-only">Explore {site.name} Travel</h2>
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" aria-label="Tripora home">
              <Logo large />
            </Link>
            <p>
              {site.tagline} <br />A world of possibilities. A journey that's yours.
            </p>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="footer-social"
              aria-label="Instagram, sample social link"
            >
              <Instagram size={17} />
              <span>A little everyday wanderlust</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </div>
          <div>
            <h3>Go somewhere</h3>
            <Link to="/destinations">Our destinations</Link>
            <Link to="/tours">Curated journeys</Link>
            <Link to="/experiences">Travel your way</Link>
            <Link to="/tours?offers=true">A little extra value</Link>
          </div>
          <div>
            <h3>Get to know us</h3>
            <Link to="/about">The Tripora story</Link>
            <Link to="/blog">The travel journal</Link>
            <Link to="/contact">Let's talk travel</Link>
            <Link to="/faq">Your questions, answered</Link>
          </div>
          <div className="footer-contact">
            <h3>Dreaming of somewhere?</h3>
            <Link to="/contact" className="footer-email">
              {site.email}
              <ArrowUpRightIcon size={17} />
            </Link>
            <p>
              Thoughtful journeys. <br />
              Personal connections. <br />
              Beautifully different.
            </p>
            <span className="footer-demo">Frontend travel template. Demo content.</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {site.name} Travel.
          </span>
          <div>
            <button onClick={() => setLegal("privacy")}>Privacy & demo data</button>
            <button onClick={() => setLegal("terms")}>Template terms</button>
            <a href="/images/credits.json" target="_blank" rel="noreferrer">
              Photo credits
            </a>
          </div>
          <span>
            Designed by <strong>{site.studio}</strong> at {site.marketplace}
          </span>
          <button
            className="back-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
      {legal && (
        <Dialog
          title={legal === "privacy" ? "Privacy and demo data" : "Template terms"}
          onClose={() => setLegal(null)}
        >
          <span className="eyebrow">A little transparency</span>
          <h2>{legal === "privacy" ? "Your data, in this demo." : "About this template."}</h2>
          <div className="prose">
            {legal === "privacy" ? (
              <>
                <p>
                  This frontend template does not send booking details, contact messages, or
                  newsletter emails to a server. Forms are held only in browser memory and clear
                  when you reload.
                </p>
                <h3>Local preferences</h3>
                <p>
                  Your selected theme and the IDs of saved tours are stored in localStorage on this
                  device. Remove saved journeys with the heart button, or clear browser site data to
                  reset all preferences.
                </p>
                <h3>Third-party content</h3>
                <p>
                  Photography and fonts are served from this website. Optional social and
                  photography-credit links take you to external websites with their own privacy
                  policies.
                </p>
                <p>
                  This is explanatory demo copy, not a production privacy policy. Replace it with a
                  policy appropriate to your business and any services you connect.
                </p>
              </>
            ) : (
              <>
                <p>
                  Tripora Travel is a frontend demonstration designed by PixelCoderStudio at
                  WEBMART. All tour prices, company information, reviews, and travel arrangements
                  are illustrative.
                </p>
                <p>
                  No real reservation is made, no message is sent, and no payment is collected. A
                  website owner must connect their own services and publish their actual business
                  terms before operating a live booking website.
                </p>
                <h3>Editable license placeholder</h3>
                <p>
                  The project includes LICENSE.md as an editable commercial-license starting point.
                  The seller must finalize usage rights, redistribution restrictions, support terms,
                  and warranties before sale. These example terms are not legal advice.
                </p>
                <p>
                  Photography remains subject to the Pexels License. Open-source packages and fonts
                  retain their own licenses.
                </p>
              </>
            )}
          </div>
        </Dialog>
      )}
    </footer>
  );
}
