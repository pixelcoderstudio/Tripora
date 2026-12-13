import { useState } from "react";
import { faqs } from "../data/faqs";
import { useSEO } from "../hooks/useSEO";
import { FAQAccordion } from "../components/FAQAccordion";
import { CTASection, EmptyState, PageHero, SearchInput } from "../components/ui";

export default function FAQ() {
  useSEO(
    "Your Questions, Answered",
    "Helpful answers about Tripora journeys, demo bookings, sample prices, travel planning, and frontend template privacy.",
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All questions");
  const categories = ["All questions", ...new Set(faqs.map((faq) => faq.category))];
  const filtered = faqs.filter(
    (faq) =>
      (category === "All questions" || faq.category === category) &&
      `${faq.question} ${faq.answer}`.toLowerCase().includes(search.trim().toLowerCase()),
  );
  return (
    <>
      <PageHero
        eyebrow="A little clarity for the road ahead"
        title={
          <>
            Good questions. <br />
            <em>Thoughtful answers.</em>
          </>
        }
        description="From first-daydream questions to the details that matter. Find a little helpful guidance here."
        image="/images/sailing.jpg"
        compact
      />
      <section className="section faq-page">
        <div className="container">
          <h2 className="sr-only">Your travel questions, answered</h2>
          <div className="faq-search">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="What would you like to know?"
              label="Search frequently asked questions"
            />
          </div>
          <div className="tabs faq-tabs" role="group" aria-label="FAQ categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="faq-results">
            <div className="results-summary">
              <span aria-live="polite">
                {filtered.length} helpful {filtered.length === 1 ? "answer" : "answers"}
              </span>
              {(search || category !== "All questions") && (
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("All questions");
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
            {filtered.length ? (
              <FAQAccordion items={filtered} />
            ) : (
              <EmptyState
                title="A question we haven't found yet."
                message="Try a shorter search or browse all questions. You can also explore our contact page."
                onReset={() => {
                  setSearch("");
                  setCategory("All questions");
                }}
              />
            )}
          </div>
        </div>
      </section>
      <CTASection
        title={
          <>
            Still a little <em>curious?</em>
          </>
        }
        description="A good conversation can open up a world of possibilities."
        to="/contact"
        label="Let's talk travel"
      />
    </>
  );
}
