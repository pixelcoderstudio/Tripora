import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock3, Heart, MapPin, Star } from "lucide-react";
import type { Article, Destination, Experience, Testimonial, Tour } from "../data/types";
import { useTripora } from "../hooks/TriporaContext";
import { money } from "../utils/format";
import { ArrowUpRightIcon } from "./ui";

export function DestinationCard({
  destination,
  detailed = false,
}: {
  destination: Destination;
  detailed?: boolean;
}) {
  return (
    <motion.article
      className="destination-card"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
    >
      <Link to={`/destinations/${destination.id}`} className="destination-image-link">
        <img
          src={destination.image}
          alt={`Discover ${destination.name}, ${destination.country}`}
          loading="lazy"
        />
        <div className="destination-gradient" />
        <div className="destination-caption">
          <div>
            <span>{destination.country}</span>
            <h3>{destination.name}</h3>
          </div>
          <span className="round-arrow">
            <ArrowUpRightIcon size={21} />
          </span>
        </div>
      </Link>
      {detailed && (
        <div className="destination-details">
          <p>{destination.description.split(". ")[0]}.</p>
          <div>
            <span>{destination.days}</span>
            <span>
              From <strong>{money(destination.budget)}</strong>
            </span>
          </div>
          <small>Best time: {destination.bestTime}</small>
        </div>
      )}
    </motion.article>
  );
}

export function SaveButton({ tourId, className = "" }: { tourId: string; className?: string }) {
  const { saved, toggleSaved } = useTripora();
  const isSaved = saved.includes(tourId);
  return (
    <button
      type="button"
      className={`save-button ${isSaved ? "is-saved" : ""} ${className}`}
      onClick={() => toggleSaved(tourId)}
      aria-pressed={isSaved}
      aria-label={isSaved ? "Remove from saved trips" : "Save this trip"}
    >
      <Heart size={18} fill={isSaved ? "currentColor" : "none"} strokeWidth={1.5} />
    </button>
  );
}

export function TourCard({ tour, list = false }: { tour: Tour; list?: boolean }) {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const travelParams = new URLSearchParams();
  for (const key of ["date", "adults", "children"]) {
    const value = query.get(key);
    if (value) travelParams.set(key, value);
  }
  const detailLink = `/tours/${tour.id}${travelParams.size ? `?${travelParams}` : ""}`;
  return (
    <motion.article
      className={`tour-card ${list ? "tour-list-card" : ""}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <div className="tour-image-wrap">
        <Link to={detailLink} tabIndex={-1} aria-hidden="true">
          <img src={tour.image} alt={`${tour.destination}: ${tour.name}`} loading="lazy" />
        </Link>
        <SaveButton tourId={tour.id} />
        {tour.originalPrice && <span className="tour-offer">A little extra value</span>}
      </div>
      <div className="tour-card-content">
        <div className="tour-location">
          <span>
            <MapPin size={13} />
            {tour.destination}, {tour.country}
          </span>
          <span className="tour-rating" title="Illustrative demo rating">
            <Star size={13} fill="currentColor" />
            {tour.rating.toFixed(1)}
          </span>
        </div>
        <Link to={detailLink}>
          <h3>{tour.name}</h3>
        </Link>
        <div className="tour-meta">
          <span>
            <Clock3 size={14} />
            {tour.duration} days
          </span>
          <span className="meta-dot" />
          <span>{tour.category}</span>
        </div>
        {list && <p className="tour-list-description">{tour.description}</p>}
        <div className="tour-card-bottom">
          <div>
            <small>From </small>
            <strong>{money(tour.price)}</strong>
            <small> / person</small>
          </div>
          <Link to={detailLink} className="text-link" aria-label={`View details of ${tour.name}`}>
            View journey
            <ArrowUpRightIcon size={16} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Link
      className="experience-card"
      to={`/experiences?style=${encodeURIComponent(experience.name)}#explore`}
    >
      <div className="experience-image">
        <img src={experience.image} alt={experience.activity} loading="lazy" />
      </div>
      <div>
        <h3>{experience.name}</h3>
        <ArrowUpRightIcon />
      </div>
      <p>{experience.description}</p>
    </Link>
  );
}

export function BlogCard({ article }: { article: Article }) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${article.id}`} className="blog-image">
        <img src={article.image} alt={article.title} loading="lazy" />
      </Link>
      <div className="article-meta">
        <span>{article.category}</span>
        <span>{article.readTime} min read</span>
      </div>
      <Link to={`/blog/${article.id}`}>
        <h3>{article.title}</h3>
      </Link>
      <p>{article.description}</p>
      <div className="blog-byline">
        <span>{article.author}</span>
        <time dateTime={article.date}>
          {new Date(`${article.date}T12:00:00`).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
    </article>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="testimonial-card">
      <div className="review-stars" role="img" aria-label="5 out of 5, illustrative demo review">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} size={15} fill="currentColor" />
        ))}
      </div>
      <blockquote>"{testimonial.quote}"</blockquote>
      <figcaption>
        <span className="avatar">{testimonial.initials}</span>
        <div>
          <strong>{testimonial.name}</strong>
          <span>
            {testimonial.trip} <span className="inline-dot">/</span> {testimonial.location}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
