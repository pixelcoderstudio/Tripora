import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, Copy, Mail } from "lucide-react";
import { articles, getArticle } from "../data/blog";
import { getDestination } from "../data/destinations";
import { useSEO } from "../hooks/useSEO";
import { useTripora } from "../hooks/TriporaContext";
import { BlogCard } from "../components/cards";
import {
  ArrowUpRightIcon,
  BackLink,
  Breadcrumb,
  Newsletter,
  PageHero,
  SectionHeading,
} from "../components/ui";
import NotFound from "./NotFound";

export default function BlogDetails() {
  const { slug = "" } = useParams();
  const article = getArticle(slug);
  const { notify } = useTripora();
  const [copied, setCopied] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  useSEO(article?.title ?? "Story Not Found", article?.description);
  if (!article) return <NotFound />;
  const destination = getDestination(article.destinationId)!;
  const pageUrl = window.location.href;
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      notify("A good story is worth sharing. Link copied.");
    } catch {
      setManualCopy(true);
      notify("Select and copy the story link below.");
    }
  };
  return (
    <>
      <PageHero
        eyebrow={`The Tripora journal / ${article.category}`}
        title={article.title}
        description={article.description}
        image={article.image}
      />
      <div className="container">
        <Breadcrumb items={[{ label: "The journal", to: "/blog" }, { label: article.title }]} />
        <div className="article-heading-details">
          <div className="author-profile">
            <span className="avatar">
              {article.author
                .split(" ")
                .map((name) => name[0])
                .join("")}
            </span>
            <div>
              <strong>{article.author}</strong>
              <span>{article.authorRole}</span>
            </div>
          </div>
          <div className="article-published">
            <time dateTime={article.date}>
              {new Date(`${article.date}T12:00:00`).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
            <span>{article.readTime} minute read</span>
          </div>
        </div>
        <div className="article-layout">
          <aside className="article-sidebar">
            <span className="eyebrow">In this story</span>
            <nav aria-label="Article table of contents">
              {article.sections.map((section, index) => (
                <a href={`#${section.id}`} key={section.id}>
                  <span>0{index + 1}</span>
                  {section.title}
                </a>
              ))}
            </nav>
            <BackLink to="/blog">Back to the journal</BackLink>
          </aside>
          <article className="article-body">
            {article.sections.map((section, index) => (
              <section id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    className={index === 0 && paragraphIndex === 0 ? "article-lead" : ""}
                    key={paragraphIndex}
                  >
                    {paragraph}
                  </p>
                ))}
                {index === 1 && (
                  <figure className="article-figure">
                    <img
                      src={destination.gallery[1]?.src ?? destination.image}
                      alt={
                        destination.gallery[1]?.alt ??
                        `The atmosphere and scenery of ${destination.name}`
                      }
                      loading="lazy"
                    />
                    <figcaption>
                      {destination.name}, {destination.country}. A little room for wonder.
                    </figcaption>
                  </figure>
                )}
                {index === 2 && <blockquote>{destination.description}</blockquote>}
              </section>
            ))}
            <div className="article-trip-link">
              <span className="eyebrow">Turn a story into your own</span>
              <h3>Dreaming of {destination.name}?</h3>
              <Link to={`/destinations/${destination.id}`} className="text-link">
                Find your {destination.name} journey
                <ArrowUpRightIcon />
              </Link>
            </div>
            <div className="share-article">
              <span>A good story is worth sharing.</span>
              <div>
                <button onClick={copyLink} className="text-link">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Link copied" : "Copy link"}
                </button>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Facebook
                  <ArrowUpRightIcon size={15} />
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(`A story from the Tripora journal: ${pageUrl}`)}`}
                  className="text-link"
                >
                  <Mail size={16} />
                  Email
                </a>
              </div>
              {manualCopy && (
                <input
                  aria-label="Article link to copy"
                  readOnly
                  value={pageUrl}
                  onFocus={(event) => event.target.select()}
                />
              )}
            </div>
            <div className="article-author-note">
              <span className="avatar">
                {article.author
                  .split(" ")
                  .map((name) => name[0])
                  .join("")}
              </span>
              <div>
                <h3>Words by {article.author}</h3>
                <p>
                  {article.authorRole}. Part of the fictional Tripora editorial team, sharing
                  thoughtful sample stories for this template.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
      <section className="section section-tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Keep your curiosity company"
            title={
              <>
                Another story.<em> Another possibility.</em>
              </>
            }
            to="/blog"
            link="All journal stories"
          />
          <div className="blog-grid">
            {articles
              .filter((item) => item.id !== article.id)
              .slice(0, 3)
              .map((item) => (
                <BlogCard key={item.id} article={item} />
              ))}
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
