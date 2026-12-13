import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { categories } from "../data/site";
import { scrollToSection } from "../utils/navigation";

const blankForm = {
  name: "",
  email: "",
  subject: "",
  interest: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(blankForm);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (success) {
      confirmation.current?.focus({ preventScroll: true });
      scrollToSection("contact-demo-confirmation");
    }
  }, [success]);
  if (success)
    return (
      <div
        className="contact-success"
        role="status"
        id="contact-demo-confirmation"
        ref={confirmation}
        tabIndex={-1}
      >
        <CheckCircle2 size={45} strokeWidth={1.2} />
        <span className="eyebrow">Demo form complete</span>
        <h2>
          A good conversation <br />
          <em>starts right here.</em>
        </h2>
        <p>Thank you, {form.name.trim().split(" ")[0]}. Your demo enquiry has been validated.</p>
        <div className="demo-notice">
          <Info size={20} />
          <p>
            <strong>No message has been sent.</strong> This is a frontend preview. Website owners
            can connect their own email or form service to receive real enquiries.
          </p>
        </div>
        <button
          className="button button-primary"
          onClick={() => {
            setSuccess(false);
            setForm(blankForm);
            setError("");
          }}
        >
          Try another demo enquiry
          <ArrowRight size={17} />
        </button>
      </div>
    );
  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (form.name.trim().length < 2) {
          setError("Please enter your name, with at least two characters.");
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
          setError("Please enter a valid email address.");
          return;
        }
        if (form.message.trim().length < 20) {
          setError("Tell us a little more. Your message should have at least 20 characters.");
          return;
        }
        setError("");
        setSuccess(true);
      }}
    >
      <span className="eyebrow">Tell us what you're dreaming of</span>
      <h2>
        Let's make it <em>something special.</em>
      </h2>
      <div className="form-row">
        <label className="form-field">
          <span>
            Your name <span className="required">*</span>
          </span>
          <input
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Alex Morgan"
          />
        </label>
        <label className="form-field">
          <span>
            Email address <span className="required">*</span>
          </span>
          <input
            autoComplete="email"
            type="email"
            required
            maxLength={120}
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="alex@example.com"
          />
        </label>
      </div>
      <div className="form-row">
        <label className="form-field">
          <span>
            What brings you here? <span className="required">*</span>
          </span>
          <select
            required
            value={form.subject}
            onChange={(event) => setForm({ ...form, subject: event.target.value })}
          >
            <option value="">Choose a subject</option>
            <option>A journey enquiry</option>
            <option>A tailor-made escape</option>
            <option>A question about the template</option>
            <option>A partnership idea</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="form-field">
          <span>Your kind of travel</span>
          <select
            value={form.interest}
            onChange={(event) => setForm({ ...form, interest: event.target.value })}
          >
            <option value="">Still discovering</option>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="form-field">
        <span>
          A little about your plans <span className="required">*</span>
        </span>
        <textarea
          required
          minLength={20}
          maxLength={2000}
          rows={6}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="A place you've always wanted to go, the people you're traveling with, a special occasion..."
        />
        <small>{form.message.length} / 2,000 characters</small>
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button button-primary" type="submit">
        Preview your enquiry
        <ArrowRight size={17} />
      </button>
      <p className="form-demo-disclosure">
        <Info size={15} />
        Demo form only. Nothing is sent or stored. Connect your own form service for real enquiries.
      </p>
    </form>
  );
}
