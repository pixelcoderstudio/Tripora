import { scrollToSection } from "../utils/navigation";
import { Link } from "react-router-dom";
import { articles } from "../data/blog";
import { useSEO } from "../hooks/useSEO";
import { useFilters } from "../hooks/useFilters";
import { BlogCard } from "../components/cards";
import {
  ArrowUpRightIcon,
  EmptyState,
  Newsletter,
  PageHero,
  Pagination,
  SearchInput,
  SectionHeading,
} from "../components/ui";

export default function Blog() {
  useSEO(
    "The Travel Journal",
    "Slow travel, local stories, and thoughtful destination guides. A little inspiration for your next chapter, from the Tripora journal.",
  );
  const { params, update, reset, requestedPage } = useFilters();
  const search = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const categories = [...new Set(articles.map((article) => article.category))];
  const filtered = articles.filter(
    (article) =>
      (!category || article.category === category) &&
      `${article.title} ${article.description} ${article.author}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const totalPages = Math.ceil(filtered.length / 6);
  const page = Math.min(requestedPage, Math.max(totalPages, 1));
  const featured = articles[0];
  return (
    <>
      <PageHero
        eyebrow="The Tripora journal"
        title={
          <>
            Stories for a <br />
            <em>more curious world.</em>
          </>
        }
        description="Notes from near and far. Small discoveries. A little inspiration for wherever life takes you next."
        image="/images/bali-fields.jpg"
      />
      <section className="section featured-article-section">
        <div className="container featured-article">
          <Link to={`/blog/${featured.id}`} className="featured-article-image">
            <img
              src={featured.image}
              alt="The green rice terraces of Bali, explored at a slower pace"
              loading="lazy"
            />
          </Link>
          <div>
            <span className="eyebrow">The editor's note / {featured.category}</span>
            <h2>
              <Link to={`/blog/${featured.id}`}>{featured.title}</Link>
            </h2>
            <p>{featured.description}</p>
            <div className="author-profile">
              <span className="avatar">OB</span>
              <div>
                <strong>{featured.author}</strong>
                <span>{featured.readTime} min read / June 18, 2026</span>
              </div>
            </div>
            <Link to={`/blog/${featured.id}`} className="text-link">
              Take a moment. Read the story.
              <ArrowUpRightIcon />
            </Link>
          </div>
        </div>
      </section>
      <section className="section journal-listing" id="journal-results">
        <div className="container">
          <SectionHeading
            eyebrow="A little wanderlust for your day"
            title={
              <>
                Let your mind <em>wander.</em>
              </>
            }
          />
          <div className="blog-search">
            <SearchInput
              value={search}
              onChange={(value) => update("q", value)}
              placeholder="Search stories, places, and possibilities..."
              label="Search articles"
            />
          </div>
          <div className="tabs blog-tabs" role="group" aria-label="Article categories">
            {["", ...categories].map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                aria-pressed={category === item}
                onClick={() => update("category", item)}
              >
                {item || "All stories"}
              </button>
            ))}
          </div>
          <div className="results-summary">
            <span aria-live="polite">{filtered.length} stories to explore</span>
            {(search || category) && <button onClick={reset}>Clear filters</button>}
          </div>
          {filtered.length ? (
            <div className="blog-grid">
              {filtered.slice((page - 1) * 6, page * 6).map((article) => (
                <BlogCard article={article} key={article.id} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="A story waiting to be found."
              message="Try another word or explore a different category."
              onReset={reset}
            />
          )}
          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={(next) => {
              update("page", String(next));
              scrollToSection("journal-results");
            }}
          />
        </div>
      </section>
      <Newsletter />
    </>
  );
}
