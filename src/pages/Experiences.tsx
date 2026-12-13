import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { experiences } from "../data/experiences";
import { tours } from "../data/tours";
import { useSEO } from "../hooks/useSEO";
import { ExperienceCard, TourCard } from "../components/cards";
import { CTASection, PageHero, Reveal, SectionHeading } from "../components/ui";
import { ImageGallery } from "../components/ImageGallery";

export default function Experiences() {
  const [params, setParams] = useSearchParams();
  const selected = experiences.find((experience) => experience.name === params.get("style"));
  useSEO(
    selected ? `${selected.name} Experiences` : "Travel Your Way",
    "From wild adventures to quiet island escapes, find a Tripora experience that feels like you.",
  );
  const related = selected
    ? tours.filter((tour) => tour.category === selected.name)
    : tours.slice(0, 3);
  const gallery = selected
    ? [selected, ...experiences.filter((item) => item.id !== selected.id).slice(0, 2)]
    : [experiences[0], experiences[4], experiences[5]];
  return (
    <>
      <PageHero
        eyebrow="The way you see the world"
        title={
          selected ? (
            <>
              {selected.name}. <em>Beautifully yours.</em>
            </>
          ) : (
            <>
              Follow what <em>moves you.</em>
            </>
          )
        }
        description={
          selected?.description ??
          "A little adventure. A little wonder. A journey that feels unmistakably like you."
        }
        image={selected?.image ?? "/images/cappadocia.jpg"}
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="There is no one way to travel"
            title={
              <>
                Find your own <em>kind of extraordinary.</em>
              </>
            }
            description="Eight ways to discover more. Which one feels like you?"
          />
          <div className="experience-grid">
            {experiences.map((experience, index) => (
              <Reveal delay={(index % 4) * 0.05} key={experience.id}>
                <ExperienceCard experience={experience} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tinted" id="explore">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A feeling worth following</span>
              <h2>
                {selected ? (
                  <>
                    {selected.name}, <em>with a little more soul.</em>
                  </>
                ) : (
                  <>
                    Small moments.<em> Extraordinary memories.</em>
                  </>
                )}
              </h2>
              <p>
                {selected?.description ??
                  "Experiences that stay with you, long after the journey ends."}
              </p>
            </div>
            {selected && (
              <button className="text-link" onClick={() => setParams({})}>
                Explore every style
                <ArrowRight size={17} />
              </button>
            )}
          </div>
          <div className="featured-activity-list">
            {(selected ? [selected] : [experiences[4], experiences[0], experiences[5]]).map(
              (experience, index) => (
                <Link
                  key={experience.id}
                  to={`/tours?category=${encodeURIComponent(experience.name)}`}
                >
                  <span className="activity-number">0{index + 1}</span>
                  <div>
                    <span className="eyebrow">{experience.name}</span>
                    <h3>{experience.activity}</h3>
                    <p>{experience.description}</p>
                  </div>
                  <ArrowRight size={25} strokeWidth={1.3} />
                </Link>
              ),
            )}
          </div>
          <ImageGallery
            images={gallery.map((experience) => ({
              src: experience.image,
              alt: experience.activity,
            }))}
            name="Tripora experiences"
          />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Turn a feeling into a journey"
            title={
              <>
                A few beautiful <em>possibilities.</em>
              </>
            }
            to={selected ? `/tours?category=${encodeURIComponent(selected.name)}` : "/tours"}
            link="Find your journey"
          />
          <div className="tour-grid">
            {related.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        to="/contact"
        label="Let's imagine your journey"
        title={
          <>
            Your kind of travel. <br />
            <em>Your kind of extraordinary.</em>
          </>
        }
      />
    </>
  );
}
