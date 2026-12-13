import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Mail,
  Search,
  X,
} from "lucide-react";
import { useTripora } from "../hooks/TriporaContext";
import { site } from "../data/site";

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className={`logo ${large ? "logo-large" : ""}`}>
      <span className="logo-symbol">
        <Compass strokeWidth={1.25} />
      </span>
      {site.name.toLowerCase()}
      <span className="logo-dot">.</span>
    </span>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  to,
  link = "Explore more",
  centered = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  to?: string;
  link?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {to && (
        <Link className="text-link" to={to}>
          {link}
          <ArrowUpRightIcon />
        </Link>
      )}
    </div>
  );
}

export function ArrowUpRightIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export function PageHero({
  eyebrow = "A world of possibilities",
  title,
  description,
  image,
  children,
  compact = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description: string;
  image: string;
  children?: ReactNode;
  compact?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <section className={`page-hero ${compact ? "page-hero-compact" : ""}`}>
      <img src={image} alt="" className="hero-image" fetchPriority="high" />
      <div className="hero-shade" />
      <div className="container page-hero-content">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow light">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map((item, index) => (
        <span key={index}>
          <ChevronRight size={12} />
          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <nav className="pagination" aria-label="Pagination">
      <button aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)}>
        <ChevronLeft size={17} />
      </button>
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
        <button
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          key={number}
          className={number === page ? "active" : ""}
          onClick={() => onChange(number)}
        >
          {number}
        </button>
      ))}
      <button
        aria-label="Next page"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        <ChevronRight size={17} />
      </button>
    </nav>
  );
}

export function EmptyState({
  title = "A new direction, perhaps?",
  message = "No journeys match these filters. Try a different destination or a wider search.",
  onReset,
}: {
  title?: string;
  message?: string;
  onReset?: () => void;
}) {
  return (
    <div className="empty-state">
      <Compass size={38} strokeWidth={1} />
      <h3>{title}</h3>
      <p>{message}</p>
      {onReset && (
        <button className="button button-primary" onClick={onReset}>
          Reset filters <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="search-input">
      <Search size={19} />
      <input
        aria-label={label}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button aria-label={`Clear ${label.toLowerCase()}`} onClick={() => onChange("")}>
          <X size={16} />
        </button>
      )}
    </div>
  );
}

export function Dialog({
  children,
  onClose,
  title,
  className = "",
}: {
  children: ReactNode;
  onClose: () => void;
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-inner">
        <button className="dialog-close icon-button" onClick={onClose} aria-label="Close dialog">
          <X size={22} />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const { notify } = useTripora();
  return (
    <section className="newsletter">
      <div className="container newsletter-inner">
        <div>
          <span className="eyebrow">A little wanderlust, delivered</span>
          <h2>
            The world is full of <em>good stories.</em>
          </h2>
          <p>Travel notes, hidden gems, and a little inspiration for your next chapter.</p>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSuccess(true);
            notify("Demo preview complete. No email was stored or subscribed.");
          }}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <div className="newsletter-field">
            <Mail size={19} />
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setSuccess(false);
              }}
              placeholder="Your email address"
            />
            <button aria-label="Preview newsletter signup" type="submit">
              {success ? <Check size={22} /> : <ArrowRight size={23} />}
            </button>
          </div>
          <small>
            {success
              ? "Demo complete. No subscription was created."
              : "A frontend preview. Connect your email platform to send newsletters."}
          </small>
        </form>
      </div>
    </section>
  );
}

export function CTASection({
  title = (
    <>
      Your next chapter <br />
      starts <em>somewhere new.</em>
    </>
  ),
  description = "Let's make it a journey you'll never forget.",
  to = "/tours",
  label = "Find your next adventure",
}: {
  title?: ReactNode;
  description?: string;
  to?: string;
  label?: string;
}) {
  return (
    <section className="cta-section">
      <img
        src="/images/sailing.jpg"
        alt="A sailboat crossing the deep blue Mediterranean Sea"
        loading="lazy"
      />
      <div className="hero-shade" />
      <Reveal className="container cta-content">
        <span className="eyebrow light">Beautiful journeys begin here</span>
        <h2>{title}</h2>
        <p>{description}</p>
        <Link className="button button-sand" to={to}>
          {label}
          <ArrowUpRightIcon />
        </Link>
      </Reveal>
    </section>
  );
}

export function AnimatedCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setCount(value);
      return;
    }
    let frame: number;
    const start = performance.now();
    const tick = (time: number) => {
      const progress = Math.min((time - start) / 1300, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value]);
  return (
    <div ref={ref} className="stat">
      <strong>
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-link">
      <ArrowLeft size={16} />
      {children}
    </Link>
  );
}
export function ScrollCue({ to }: { to: string }) {
  return (
    <a className="scroll-cue" href={to} aria-label="Scroll to discover">
      <ArrowDown size={20} />
    </a>
  );
}
