import { scrollToSection } from "../utils/navigation";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Grid2X2, List, SlidersHorizontal } from "lucide-react";
import { tours } from "../data/tours";
import { destinations } from "../data/destinations";
import { categories } from "../data/site";
import { useFilters } from "../hooks/useFilters";
import { useSEO } from "../hooks/useSEO";
import { useTripora } from "../hooks/TriporaContext";
import { TourCard } from "../components/cards";
import { FilterSidebar } from "../components/FilterSidebar";
import { ArrowUpRightIcon, EmptyState, PageHero, Pagination, SearchInput } from "../components/ui";
import { displayDate, money, parseDate } from "../utils/format";

export default function Tours() {
  useSEO(
    "Thoughtfully Curated Journeys",
    "Explore 18 small-group journeys. Filter by destination, budget, duration, and travel style, then plan your demo journey.",
  );
  const { params, update, reset, requestedPage } = useFilters();
  const { saved } = useTripora();
  const [view, setView] = useState<"grid" | "list">("grid");
  const search = params.get("q") ?? "";
  const destination = params.get("destination") ?? "";
  const category = params.get("category") ?? "";
  const maxPrice = Number(params.get("price") ?? "3000") || 3000;
  const duration = params.get("duration") ?? "";
  const sort = params.get("sort") ?? "recommended";
  const offers = params.get("offers") === "true";
  const savedOnly = params.get("saved") === "true";
  const travelDate = parseDate(params.get("date"));
  const filtered = tours.filter(
    (tour) =>
      (!destination || tour.destinationId === destination) &&
      (!category || tour.category === category) &&
      tour.price <= maxPrice &&
      (!offers || tour.originalPrice) &&
      (!savedOnly || saved.includes(tour.id)) &&
      (!duration ||
        (duration === "short"
          ? tour.duration <= 4
          : duration === "week"
            ? tour.duration >= 5 && tour.duration <= 7
            : tour.duration >= 8)) &&
      `${tour.name} ${tour.destination} ${tour.country}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "popular") filtered.sort((a, b) => b.reviews - a.reviews);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  const totalPages = Math.ceil(filtered.length / 6);
  const page = Math.min(requestedPage, Math.max(totalPages, 1));
  const changePage = (next: number) => {
    update("page", String(next));
    scrollToSection("tour-results");
  };
  return (
    <>
      <PageHero
        eyebrow="The art of a beautiful journey"
        title={
          <>
            Go beyond <em>the ordinary.</em>
          </>
        }
        description="Thoughtfully chosen places. Meaningful experiences. Journeys with a little more soul."
        image="/images/bali-terraces.jpg"
      />
      <section className="section tour-listing" id="tour-results">
        <div className="container">
          <div className="listing-intro">
            <div>
              <span className="eyebrow">Made for your kind of adventure</span>
              <h2>
                Your next story <em>starts here.</em>
              </h2>
            </div>
            <span className="listing-demo">Curated demo journeys / Sample USD prices</span>
          </div>
          <div className="tour-listing-layout">
            <FilterSidebar onReset={reset}>
              <div className="filter-group">
                <label htmlFor="filter-destination">Somewhere in mind?</label>
                <select
                  id="filter-destination"
                  value={destination}
                  onChange={(event) => update("destination", event.target.value)}
                >
                  <option value="">Anywhere beautiful</option>
                  {destinations.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}, {item.country}
                    </option>
                  ))}
                </select>
              </div>
              <div className="filter-group price-filter">
                <label htmlFor="filter-price">
                  Your budget <span>Up to {money(maxPrice)}</span>
                </label>
                <input
                  id="filter-price"
                  type="range"
                  min="500"
                  max="3000"
                  step="50"
                  value={maxPrice}
                  onChange={(event) => update("price", event.target.value)}
                />
                <div>
                  <span>$500</span>
                  <span>$3,000</span>
                </div>
                <small>Sample price per adult, in USD</small>
              </div>
              <div className="filter-group">
                <label htmlFor="filter-duration">Time to explore</label>
                <select
                  id="filter-duration"
                  value={duration}
                  onChange={(event) => update("duration", event.target.value)}
                >
                  <option value="">Any length of stay</option>
                  <option value="short">A little getaway: 1 - 4 days</option>
                  <option value="week">A week away: 5 - 7 days</option>
                  <option value="long">A longer escape: 8+ days</option>
                </select>
              </div>
              <div className="filter-group">
                <label htmlFor="filter-category">Your travel style</label>
                <select
                  id="filter-category"
                  value={category}
                  onChange={(event) => update("category", event.target.value)}
                >
                  <option value="">Every kind of traveler</option>
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
              <div className="filter-checkboxes">
                <label>
                  <input
                    type="checkbox"
                    checked={offers}
                    onChange={(event) => update("offers", event.target.checked ? "true" : "")}
                  />
                  Journeys with special offers
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={savedOnly}
                    onChange={(event) => update("saved", event.target.checked ? "true" : "")}
                  />
                  Only my saved journeys
                </label>
              </div>
            </FilterSidebar>
            <div className="tour-results">
              <SearchInput
                value={search}
                onChange={(value) => update("q", value)}
                placeholder="Search a destination or journey..."
                label="Search tours"
              />
              {travelDate && (
                <div className="search-trip-note">
                  Planning for {displayDate(travelDate)} <span>/</span>{" "}
                  {Math.max(1, Number(params.get("adults")) || 2) +
                    Math.max(0, Number(params.get("children")) || 0)}{" "}
                  travelers <small>Preferences carried through to your demo planner.</small>
                </div>
              )}
              <div className="tour-results-toolbar">
                <span aria-live="polite">
                  {filtered.length}{" "}
                  {filtered.length === 1 ? "beautiful journey" : "beautiful journeys"}
                </span>
                <div>
                  <label className="sort-control">
                    <SlidersHorizontal size={15} />
                    <select
                      aria-label="Sort tours"
                      value={sort}
                      onChange={(event) => update("sort", event.target.value)}
                    >
                      <option value="recommended">Our recommendations</option>
                      <option value="price-asc">Price: low to high</option>
                      <option value="price-desc">Price: high to low</option>
                      <option value="popular">Most popular</option>
                      <option value="rating">Highest rated</option>
                    </select>
                  </label>
                  <div className="view-toggle">
                    <button
                      className={view === "grid" ? "active" : ""}
                      aria-label="Grid view"
                      aria-pressed={view === "grid"}
                      onClick={() => setView("grid")}
                    >
                      <Grid2X2 size={17} />
                    </button>
                    <button
                      className={view === "list" ? "active" : ""}
                      aria-label="List view"
                      aria-pressed={view === "list"}
                      onClick={() => setView("list")}
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>
              {filtered.length ? (
                <div className={view === "grid" ? "tour-grid results-grid" : "tour-list"}>
                  {filtered.slice((page - 1) * 6, page * 6).map((tour) => (
                    <TourCard key={tour.id} tour={tour} list={view === "list"} />
                  ))}
                </div>
              ) : (
                <EmptyState onReset={reset} />
              )}
              <Pagination page={page} totalPages={totalPages} onChange={changePage} />
              <p className="section-note">
                Demo journeys only. No live availability. All ratings are illustrative.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="featured-journey">
        <img
          src="/images/santorini-evening.jpg"
          alt="A golden sunset over the whitewashed villages of Santorini"
          loading="lazy"
        />
        <div className="hero-shade" />
        <div className="container">
          <span className="eyebrow light">The editor's escape</span>
          <h2>
            Some sunsets <em>change everything.</em>
          </h2>
          <p>
            Six unhurried days in Santorini. A little sailing, a little exploring, and a lot of
            simply being.
          </p>
          <Link to="/tours/santorini-escape" className="button button-sand">
            An Aegean Love Story
            <ArrowUpRightIcon />
          </Link>
        </div>
      </section>
    </>
  );
}
