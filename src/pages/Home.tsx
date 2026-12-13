import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, HeartHandshake, Leaf } from "lucide-react";
import { destinations } from "../data/destinations";
import { tours } from "../data/tours";
import { experiences } from "../data/experiences";
import { articles } from "../data/blog";
import { site } from "../data/site";
import { useSEO } from "../hooks/useSEO";
import { DestinationCard, TourCard, ExperienceCard, BlogCard } from "../components/cards";
import { ArrowUpRightIcon, CTASection, Newsletter, Reveal, SectionHeading } from "../components/ui";
import { SearchPanel } from "../components/SearchPanel";
import { TestimonialCarousel } from "../components/TestimonialCarousel";

export default function Home() {
  useSEO(
    "Discover More. Travel Beautifully.",
    "Discover extraordinary destinations and thoughtfully curated journeys with Tripora. Explore a premium frontend travel experience.",
  );
  const reduced = useReducedMotion();
  const [continent, setContinent] = useState("All destinations");
  const featured = destinations
    .filter(
      (destination) => continent === "All destinations" || destination.continent === continent,
    )
    .slice(0, 6);
  return (
    <>
      <section className="home-hero">
        <motion.img
          className="hero-image"
          src="/images/amalfi-sunlight.jpg"
          alt="Sunlight falling over the beautiful Amalfi Coast and the blue Mediterranean Sea"
          fetchPriority="high"
          initial={{ scale: reduced ? 1 : 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 9, ease: "easeOut" }}
        />
        <div className="hero-shade" />
        <div className="container home-hero-content">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-brand">
              {site.name.toLowerCase()}
              <span>.</span>
            </div>
            <p className="hero-tagline">{site.tagline}</p>
          </motion.div>
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6 }}
          >
            Explore the World. <br />
            <em>Create Your Own Story.</em>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.6 }}
          >
            Discover extraordinary destinations, unforgettable experiences
            <br className="desktop-break" /> and journeys designed around you.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6 }}
          >
            <Link to="/destinations" className="button button-sand">
              Find your somewhere
              <ArrowUpRightIcon size={18} />
            </Link>
            <Link to="/tours" className="hero-text-link">
              Explore our journeys
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>
      <SearchPanel />

      <section className="section featured-destinations" id="destinations">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="The world is calling"
              title={
                <>
                  Some places <em>stay with you.</em>
                </>
              }
              description="Find the places you've dreamed of. And the ones you haven't imagined yet."
              to="/destinations"
              link="All destinations"
            />
            <div
              className="tabs destination-tabs"
              role="group"
              aria-label="Featured destination regions"
            >
              {["All destinations", "Europe", "Asia", "Middle East"].map((item) => (
                <button
                  key={item}
                  className={continent === item ? "active" : ""}
                  onClick={() => setContinent(item)}
                  aria-pressed={continent === item}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>
          <div className="destination-grid">
            {featured.map((destination, index) => (
              <Reveal key={destination.id} delay={(index % 3) * 0.07}>
                <DestinationCard destination={destination} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Thoughtfully curated. Beautifully yours."
              title={
                <>
                  Not just a trip. <br />
                  <em>A story worth telling.</em>
                </>
              }
              description="Our most-loved journeys, made for the way you want to see the world."
              to="/tours"
              link="Explore all journeys"
            />
          </Reveal>
          <div className="tour-grid">
            {tours.slice(0, 6).map((tour, index) => (
              <Reveal key={tour.id} delay={(index % 3) * 0.06}>
                <TourCard tour={tour} />
              </Reveal>
            ))}
          </div>
          <p className="section-note">
            All prices are sample USD estimates. Ratings are illustrative demo content.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Your world. Your way."
              title={
                <>
                  What kind of traveler <em>are you?</em>
                </>
              }
              description="Follow your curiosity. We'll help you find the journey that feels like you."
              to="/experiences"
              link="Find your travel style"
            />
          </Reveal>
          <div className="experience-grid home-experiences">
            {[experiences[0], experiences[1], experiences[4], experiences[2]].map(
              (experience, index) => (
                <Reveal key={experience.id} delay={index * 0.06}>
                  <ExperienceCard experience={experience} />
                </Reveal>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="why-section">
        <div className="container why-layout">
          <Reveal className="why-image">
            <img
              src="/images/bali-terraces.jpg"
              alt="Sunlit emerald rice terraces in Bali"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="why-copy">
            <span className="eyebrow">A different way to discover</span>
            <h2>
              A little more thought. <br />
              <em>A lot more feeling.</em>
            </h2>
            <p>
              We believe the best journeys don't just take you somewhere new. They make you see the
              world a little differently.
            </p>
            <div className="values-list">
              {[
                {
                  Icon: Compass,
                  title: "Curated with care",
                  text: "Extraordinary places and experiences, chosen for the stories they tell.",
                },
                {
                  Icon: HeartHandshake,
                  title: "People, not just places",
                  text: "Local connections that bring you closer to the heart of a destination.",
                },
                {
                  Icon: Leaf,
                  title: "Travel a little more thoughtfully",
                  text: "Smaller groups, independent stays, and a more considered pace.",
                },
              ].map(({ Icon, title, text }) => (
                <div key={title}>
                  <Icon size={23} strokeWidth={1.3} />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/about" className="text-link">
              Get to know Tripora
              <ArrowUpRightIcon />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="special-offer">
        <img
          src="/images/maldives-beach.jpg"
          alt="A quiet white-sand beach and palm trees in the Maldives"
          loading="lazy"
        />
        <div className="offer-shade" />
        <Reveal className="container offer-content">
          <span className="eyebrow">A little more reason to go</span>
          <h2>
            Your dream escape. <br />
            <em>A little closer.</em>
          </h2>
          <p>
            Beautiful journeys with a little extra value. <br />
            Explore our thoughtfully selected sample offers.
          </p>
          <Link to="/tours?offers=true" className="button button-primary">
            Discover the collection
            <ArrowUpRightIcon />
          </Link>
          <small>Illustrative offers. No live availability or reservations.</small>
        </Reveal>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="On our radar"
              title={
                <>
                  Where will your curiosity <em>take you?</em>
                </>
              }
              description="A few places we're dreaming about right now."
              to="/destinations"
              link="Follow your curiosity"
            />
          </Reveal>
          <div className="trending-grid">
            {[destinations[13], destinations[10], destinations[16]].map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-feature">
        <div className="editorial-feature-image">
          <img
            src="/images/kyoto-bamboo.jpg"
            alt="Sunlight filtering through the bamboo forests of Kyoto"
            loading="lazy"
          />
        </div>
        <Reveal className="editorial-feature-copy">
          <span className="eyebrow">More than a moment</span>
          <h2>
            Don't just see it. <br />
            <em>Feel part of it.</em>
          </h2>
          <p>
            The quiet of a Kyoto garden. The warmth of a family kitchen. A conversation that stays
            with you. Discover experiences that bring a place to life.
          </p>
          <Link to="/experiences" className="text-link">
            Find a meaningful experience
            <ArrowUpRightIcon />
          </Link>
        </Reveal>
      </section>

      <section className="section how-section">
        <div className="container">
          <SectionHeading
            centered
            eyebrow="From a little daydream to a beautiful journey"
            title={
              <>
                Your somewhere starts <em>right here.</em>
              </>
            }
          />
          <div className="steps-grid">
            {[
              {
                number: "01",
                title: "Follow your curiosity",
                text: "Explore beautiful destinations and find a journey that feels like you.",
              },
              {
                number: "02",
                title: "Make it your own",
                text: "Choose your dates, your travel companions, and the little extras.",
              },
              {
                number: "03",
                title: "Imagine the possibilities",
                text: "Preview your itinerary and estimated price in our easy demo planner.",
              },
            ].map((step) => (
              <Reveal key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
          <Link to="/tours" className="text-link">
            Let's start exploring
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <TestimonialCarousel />

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="Notes from near and far"
              title={
                <>
                  A little inspiration. <br />
                  <em>A world of possibilities.</em>
                </>
              }
              description="Thoughtful travel stories for wherever life takes you next."
              to="/blog"
              link="Read the journal"
            />
          </Reveal>
          <div className="blog-grid">
            {articles.slice(0, 3).map((article) => (
              <BlogCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
      <CTASection />
    </>
  );
}
