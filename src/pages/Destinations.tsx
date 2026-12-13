import { scrollToSection } from "../utils/navigation";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { destinations } from "../data/destinations";
import { categories, continents } from "../data/site";
import { useSEO } from "../hooks/useSEO";
import { useFilters } from "../hooks/useFilters";
import { DestinationCard } from "../components/cards";
import {
  CTASection,
  EmptyState,
  PageHero,
  Pagination,
  SearchInput,
  SectionHeading,
} from "../components/ui";

export default function Destinations() {
  useSEO(
    "Extraordinary Destinations",
    "Discover 18 beautiful destinations. Filter by continent, country, and travel style to find your next journey.",
  );
  const { params, update, reset, requestedPage } = useFilters();
  const search = params.get("q") ?? "";
  const continent = params.get("continent") ?? "All destinations";
  const country = params.get("country") ?? "";
  const category = params.get("category") ?? "";
  const countries = [...new Set(destinations.map((destination) => destination.country))].sort();
  const filtered = destinations.filter(
    (destination) =>
      (continent === "All destinations" || destination.continent === continent) &&
      (!country || destination.country === country) &&
      (!category || destination.category === category) &&
      `${destination.name} ${destination.country} ${destination.continent}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const totalPages = Math.ceil(filtered.length / 9);
  const page = Math.min(requestedPage, Math.max(totalPages, 1));
  const changePage = (next: number) => {
    update("page", String(next));
    scrollToSection("destination-results");
  };
  return (
    <>
      <PageHero
        eyebrow="The Tripora collection"
        title={
          <>
            Find your <em>somewhere.</em>
          </>
        }
        description="Some places call to you. Others take you by surprise. Discover a world worth exploring."
        image="/images/santorini.jpg"
      />
      <section className="section destination-listing" id="destination-results">
        <div className="container">
          <SectionHeading
            eyebrow="A world of possibilities"
            title={
              <>
                Where would you like <em>to go?</em>
              </>
            }
            description="18 extraordinary destinations. So many ways to make them your own."
          />
          <div className="destination-filterbar">
            <SearchInput
              value={search}
              onChange={(value) => update("q", value)}
              placeholder="A city, a country, a daydream..."
              label="Search destinations"
            />
            <label className="select-field">
              <span className="sr-only">Filter by country</span>
              <select
                aria-label="Filter by country"
                value={country}
                onChange={(event) => update("country", event.target.value)}
              >
                <option value="">All countries</option>
                {countries.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="select-field">
              <span className="sr-only">Filter by travel category</span>
              <select
                aria-label="Filter by travel category"
                value={category}
                onChange={(event) => update("category", event.target.value)}
              >
                <option value="">Every travel style</option>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="tabs destination-tabs" role="group" aria-label="Continent filters">
            {continents.map((item) => (
              <button
                key={item}
                aria-pressed={continent === item}
                className={continent === item ? "active" : ""}
                onClick={() => update("continent", item === "All destinations" ? "" : item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="results-summary">
            <span aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "destination" : "destinations"} to inspire
              your next chapter
            </span>
            {(search || country || category || continent !== "All destinations") && (
              <button onClick={reset}>Clear filters</button>
            )}
          </div>
          {filtered.length ? (
            <div className="destination-grid detailed-destinations">
              {filtered.slice((page - 1) * 9, page * 9).map((destination) => (
                <DestinationCard key={destination.id} destination={destination} detailed />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Let's find a different somewhere."
              message="No destinations match your selection. Try another country or travel style."
              onReset={reset}
            />
          )}
          <Pagination page={page} totalPages={totalPages} onChange={changePage} />
          <p className="section-note">
            Seasonal guidance and budgets are illustrative. Check current travel information before
            planning.
          </p>
        </div>
      </section>
      <section className="section section-tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Look a little closer"
            title={
              <>
                One country.<em> Countless discoveries.</em>
              </>
            }
            description="Follow a familiar name somewhere wonderfully unexpected."
          />
          <div className="country-grid">
            {[
              {
                name: "Italy",
                image: "/images/venice.jpg",
                text: "A lifetime of la dolce vita",
              },
              {
                name: "Japan",
                image: "/images/kyoto.jpg",
                text: "Tradition meets tomorrow",
              },
              {
                name: "Thailand",
                image: "/images/phuket.jpg",
                text: "A warmer kind of welcome",
              },
            ].map((item) => (
              <Link
                key={item.name}
                to={`/destinations?country=${encodeURIComponent(item.name)}`}
                className="country-link"
                onClick={() => scrollToSection("destination-results")}
              >
                <img src={item.image} alt={`Discover ${item.name}`} loading="lazy" />
                <div>
                  <span>{item.text}</span>
                  <h3>
                    {item.name}
                    <ArrowRight size={22} />
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
