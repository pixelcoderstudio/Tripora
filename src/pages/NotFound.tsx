import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { ArrowUpRightIcon } from "../components/ui";

export default function NotFound() {
  useSEO("A Little Off the Beaten Path");
  return (
    <section className="not-found container">
      <Compass size={64} strokeWidth={1} />
      <span className="eyebrow">404 / A little off the beaten path</span>
      <h1>
        Let's find your <br />
        <em>way back.</em>
      </h1>
      <p>This page may have moved, but there's still a world of beautiful places to discover.</p>
      <Link to="/" className="button button-primary">
        Back to somewhere beautiful
        <ArrowUpRightIcon />
      </Link>
    </section>
  );
}
