import { Link, useParams } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock3, Sun, Wallet } from "lucide-react";
import { destinations, getDestination } from "../data/destinations";
import { tours } from "../data/tours";
import { useSEO } from "../hooks/useSEO";
import { DestinationCard, TourCard } from "../components/cards";
import {
  ArrowUpRightIcon,
  Breadcrumb,
  CTASection,
  PageHero,
  SectionHeading,
} from "../components/ui";
import { ImageGallery } from "../components/ImageGallery";
import { money } from "../utils/format";
import NotFound from "./NotFound";

export default function DestinationDetails() {
  const { slug = "" } = useParams();
  const destination = getDestination(slug);
  useSEO(
    destination ? `Discover ${destination.name}, ${destination.country}` : "Destination Not Found",
    destination?.description,
  );
  if (!destination) return <NotFound />;
  const recommended = tours.filter((tour) => tour.destinationId === destination.id);
  const related = [
    ...destinations.filter(
      (item) => item.id !== destination.id && item.continent === destination.continent,
    ),
    ...destinations.filter((item) => item.continent !== destination.continent),
  ].slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow={`${destination.country} / ${destination.continent}`}
        title={
          <>
            {destination.name}. <em>Stay a little longer.</em>
          </>
        }
        description={destination.description}
        image={destination.image}
      />
      <div className="container">
        <Breadcrumb
          items={[{ label: "Destinations", to: "/destinations" }, { label: destination.name }]}
        />
      </div>
      <section className="section detail-intro-section">
        <div className="container">
          <div className="destination-intro">
            <div>
              <span className="eyebrow">A closer look at {destination.name}</span>
              <h2>
                Let a new place <br />
                <em>change your perspective.</em>
              </h2>
            </div>
            <div>
              <p>{destination.description}</p>
              <p>
                Our {destination.name} collection brings together the places, people, and small
                details that make a journey feel personal. Think thoughtful local experiences,
                handpicked stays, and time to follow your own curiosity.
              </p>
              <Link to={`/tours?destination=${destination.id}`} className="text-link">
                Find your {destination.name} journey
                <ArrowUpRightIcon />
              </Link>
            </div>
          </div>
          <div className="destination-facts">
            {[
              {
                Icon: CalendarDays,
                label: "The best time to go",
                value: destination.bestTime,
              },
              {
                Icon: Clock3,
                label: "Stay a little while",
                value: destination.days,
              },
              {
                Icon: Wallet,
                label: "Sample journey budget",
                value: `From ${money(destination.budget)}`,
              },
              {
                Icon: Sun,
                label: "Typical seasonal weather",
                value: destination.temperature,
              },
            ].map(({ Icon, label, value }) => (
              <div key={label}>
                <Icon size={22} strokeWidth={1.3} />
                <div>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              </div>
            ))}
          </div>
          <p className="section-note left">
            Static seasonal averages and example budgets, not live weather or quotations.
          </p>
          <ImageGallery images={destination.gallery} name={destination.name} />
        </div>
      </section>
      <section className="section section-tinted">
        <div className="container">
          <SectionHeading
            eyebrow="The moments that make the journey"
            title={
              <>
                A few things <em>not to miss.</em>
              </>
            }
            description={`Go beyond the obvious and find your own way into ${destination.name}.`}
          />
          <div className="attraction-grid">
            {destination.attractions.map((attraction, index) => (
              <article key={attraction}>
                <span className="step-number">0{index + 1}</span>
                <h3>{attraction}</h3>
                <p>
                  Make time to explore this defining part of {destination.name}, with the insight of
                  a local host and room to discover the details for yourself.
                </p>
                <Link to={`/tours/${recommended[0]?.id}`} className="text-link">
                  Explore the itinerary
                  <ArrowUpRightIcon size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container destination-experiences-layout">
          <div>
            <span className="eyebrow">Closer to the heart of a place</span>
            <h2>
              Don't just visit. <br />
              <em>Feel connected.</em>
            </h2>
            <p>Small, meaningful experiences that make a place feel a little more like your own.</p>
            <div className="travel-tip">
              <span className="eyebrow">A little local wisdom</span>
              <p>{destination.tip}</p>
              <small>
                Check current official guidance, entry requirements, and accessibility before
                traveling.
              </small>
            </div>
          </div>
          <div className="local-experience-list">
            {destination.experiences.map((experience, index) => (
              <Link key={experience} to={`/tours?destination=${destination.id}`}>
                <span>0{index + 1}</span>
                <h3>{experience}</h3>
                <ArrowUpRightIcon size={22} />
              </Link>
            ))}
            <Link to="/contact" className="text-link">
              Tell us what you love
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-tinted">
        <div className="container">
          <SectionHeading
            eyebrow={`Your ${destination.name} chapter`}
            title={
              <>
                A journey with <em>your name on it.</em>
              </>
            }
            to={`/tours?destination=${destination.id}`}
            link={`All ${destination.name} tours`}
          />
          <div className="tour-grid">
            {[
              ...recommended,
              ...tours
                .filter(
                  (tour) =>
                    tour.destinationId !== destination.id &&
                    related.some((item) => item.id === tour.destinationId),
                )
                .slice(0, 2),
            ].map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Let your curiosity wander"
            title={
              <>
                Somewhere else <em>to fall in love with.</em>
              </>
            }
          />
          <div className="destination-grid">
            {related.map((item) => (
              <DestinationCard key={item.id} destination={item} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        to={`/tours?destination=${destination.id}`}
        label={`Explore ${destination.name} journeys`}
      />
    </>
  );
}
