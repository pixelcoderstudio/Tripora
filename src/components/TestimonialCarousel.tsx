import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "../data/testimonials";
import { TestimonialCard } from "./cards";

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  return (
    <section className="testimonial-section">
      <div className="container testimonial-layout">
        <div>
          <span className="eyebrow">The stories that stay with us</span>
          <h2>
            Beautiful places. <br />
            <em>Even better memories.</em>
          </h2>
          <p>Travel is personal. So are the stories we bring home.</p>
          <small className="demo-label">Illustrative traveler stories for this template.</small>
          <div className="carousel-buttons">
            <button
              className="circle-button"
              onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={19} />
            </button>
            <button
              className="circle-button"
              onClick={() => setActive((active + 1) % testimonials.length)}
              aria-label="Next testimonial"
            >
              <ArrowRight size={19} />
            </button>
            <span>
              {String(active + 1).padStart(2, "0")}{" "}
              <span>/ {String(testimonials.length).padStart(2, "0")}</span>
            </span>
          </div>
        </div>
        <div className="testimonial-stage" aria-live="polite">
          <Quote className="quote-mark" size={48} strokeWidth={1} />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
            >
              <TestimonialCard testimonial={testimonials[active]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
