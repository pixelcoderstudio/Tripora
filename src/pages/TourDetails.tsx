import { Link, useLocation, useParams } from "react-router-dom";
import { BedDouble, Check, Clock3, Compass, MapPin, UsersRound, X } from "lucide-react";
import { getTour, tours } from "../data/tours";
import { getDestination } from "../data/destinations";
import { testimonials } from "../data/testimonials";
import { useSEO } from "../hooks/useSEO";
import { SaveButton, TestimonialCard, TourCard } from "../components/cards";
import { ArrowUpRightIcon, Breadcrumb, PageHero, SectionHeading } from "../components/ui";
import { ImageGallery } from "../components/ImageGallery";
import { BookingSummary } from "../components/BookingSummary";
import { FAQAccordion } from "../components/FAQAccordion";
import NotFound from "./NotFound";

export default function TourDetails() {
  const { slug = "" } = useParams();
  const location = useLocation();
  const tour = getTour(slug);
  useSEO(tour?.name ?? "Journey Not Found", tour?.description);
  if (!tour) return <NotFound />;
  const destination = getDestination(tour.destinationId)!;
  const similar = [
    ...tours.filter((item) => item.id !== tour.id && item.category === tour.category),
    ...tours.filter((item) => item.id !== tour.id && item.category !== tour.category),
  ].slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow={`${tour.destination}, ${tour.country} / ${tour.category}`}
        title={tour.name}
        description={tour.description}
        image={tour.image}
      />
      <div className="container">
        <Breadcrumb items={[{ label: "Journeys", to: "/tours" }, { label: tour.name }]} />
        <div className="tour-detail-topline">
          <div className="tour-detail-facts">
            <span>
              <Clock3 size={18} />
              {tour.duration} days
            </span>
            <span>
              <UsersRound size={18} />
              Up to {tour.groupSize} travelers
            </span>
            <span>
              <BedDouble size={18} />
              Boutique stays
            </span>
            <span>
              <Compass size={18} />
              {tour.category}
            </span>
          </div>
          <div className="save-detail">
            <SaveButton tourId={tour.id} />
            <span>Save this journey</span>
          </div>
        </div>
        <ImageGallery images={destination.gallery} name={tour.destination} />
        <nav className="detail-tabs" aria-label="Journey sections">
          {[
            ["overview", "The overview"],
            ["itinerary", "Day by day"],
            ["included", "What's included"],
            ["good-to-know", "Good to know"],
            ["reviews", "Traveler stories"],
          ].map(([id, label]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </nav>
        <div className="detail-layout">
          <div className="detail-main">
            <section id="overview" className="detail-section">
              <span className="eyebrow">Thoughtfully curated. Beautifully yours.</span>
              <h2>
                A little more than <em>a getaway.</em>
              </h2>
              <p>{tour.description}</p>
              <p>
                This {tour.duration}-day journey balances the places you've dreamed of with the
                small discoveries you couldn't have planned. Travel with a small group, settle into
                locally inspired stays, and enjoy the kind of thoughtful details that let you simply
                be there.
              </p>
              <h3>Your journey, at a glance</h3>
              <ul className="highlight-list">
                {tour.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Check size={17} />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <Link className="text-link" to={`/destinations/${destination.id}`}>
                <MapPin size={16} />
                Get to know {destination.name}
                <ArrowUpRightIcon size={16} />
              </Link>
            </section>
            <section id="itinerary" className="detail-section">
              <span className="eyebrow">Every day, a new story</span>
              <h2>
                A journey that <em>unfolds beautifully.</em>
              </h2>
              <p>
                A little structure. Plenty of room for wonder. This is your sample day-by-day
                itinerary.
              </p>
              <FAQAccordion
                items={tour.itinerary.map((day, index) => ({
                  id: `day-${index + 1}`,
                  question: `Day ${index + 1}: ${day.title}`,
                  answer: day.description,
                }))}
              />
            </section>
            <section id="included" className="detail-section">
              <h2>
                The details, <em>taken care of.</em>
              </h2>
              <div className="inclusions-grid">
                <div>
                  <h3>Included in your journey</h3>
                  <ul>
                    {tour.included.map((item) => (
                      <li key={item}>
                        <Check size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Not included</h3>
                  <ul>
                    {tour.excluded.map((item) => (
                      <li key={item}>
                        <X size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
            <section id="good-to-know" className="detail-section">
              <span className="eyebrow">A little preparation goes a long way</span>
              <h2>
                Before <em>you go.</em>
              </h2>
              <h3>A beautiful place to stay</h3>
              <p>{tour.accommodation}</p>
              <h3>Travel requirements</h3>
              <p>
                Make sure your passport meets your destination's validity requirements. Visa rules
                depend on your nationality and can change; consult official government sources.
                Comprehensive travel insurance is recommended. Tell your live travel provider about
                access, dietary, or health-related needs before confirming a real journey.
              </p>
              <h3>A note from your local host</h3>
              <p>{destination.tip}</p>
              <p className="demo-notice">
                This itinerary, accommodation, and all travel services are editable demo examples.
                No operator has confirmed these arrangements. Website owners must connect their own
                booking service before accepting real reservations.
              </p>
            </section>
            <section id="reviews" className="detail-section">
              <span className="eyebrow">Journeys become stories</span>
              <h2>
                The moments <em>that stay.</em>
              </h2>
              <p className="demo-label">
                Illustrative reviews for this template. Not verified customer experiences.
              </p>
              {testimonials.slice(0, 2).map((testimonial) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} />
              ))}
            </section>
          </div>
          <div className="detail-aside">
            <BookingSummary tour={tour} query={location.search}>
              <Link className="summary-help" to="/contact">
                Have a question? Let's talk.
              </Link>
            </BookingSummary>
          </div>
        </div>
      </div>
      <section className="section section-tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Keep a little room for possibility"
            title={
              <>
                Your next adventure <em>might be here.</em>
              </>
            }
            to="/tours"
            link="All journeys"
          />
          <div className="tour-grid">
            {similar.map((item) => (
              <TourCard tour={item} key={item.id} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
