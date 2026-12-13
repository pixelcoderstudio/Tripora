import { Link } from "react-router-dom";
import { Compass, HeartHandshake, Leaf } from "lucide-react";
import { team } from "../data/site";
import { useSEO } from "../hooks/useSEO";
import {
  AnimatedCounter,
  ArrowUpRightIcon,
  CTASection,
  PageHero,
  Reveal,
  SectionHeading,
} from "../components/ui";
import { TestimonialCarousel } from "../components/TestimonialCarousel";

export default function About() {
  useSEO(
    "The Tripora Story",
    "Meet the philosophy behind Tripora: thoughtful journeys, local connections, and a more beautiful way to see the world.",
  );
  return (
    <>
      <PageHero
        eyebrow="Our story. Your next chapter."
        title={
          <>
            A world worth exploring. <br />
            <em>A better way to see it.</em>
          </>
        }
        description="We believe travel should be more than going somewhere. It should mean something."
        image="/images/amalfi.jpg"
      />
      <section className="section">
        <div className="container about-story">
          <Reveal>
            <span className="eyebrow">The heart of Tripora</span>
            <h2>
              It began with <br />
              <em>a different kind of journey.</em>
            </h2>
            <p>
              Not the one with the most stamps in a passport. The one with a conversation that
              stayed with us. A meal that tasted like a place. A moment we wished would last a
              little longer.
            </p>
            <p>
              That is the idea behind Tripora: beautifully considered journeys that bring you closer
              to a destination, without losing sight of what makes travel personal. We choose fewer
              stops, better stories, and a little more space to simply be.
            </p>
            <p>
              From the quiet gardens of Kyoto to the sun-warmed lanes of Santorini, our collections
              are an invitation to discover more, and travel beautifully.
            </p>
            <Link to="/tours" className="text-link">
              Find your next chapter
              <ArrowUpRightIcon />
            </Link>
            <small className="demo-label">
              This is a replaceable demo company story, created for the Tripora template.
            </small>
          </Reveal>
          <Reveal className="about-story-image">
            <img
              src="/images/bali-fields.jpg"
              alt="A winding path through the green rice fields of Bali"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>
      <section className="about-mission">
        <div className="container mission-grid">
          <div>
            <span className="eyebrow">Our purpose</span>
            <h2>
              Less ordinary. <br />
              <em>More meaningful.</em>
            </h2>
            <p>
              To make thoughtful, personal travel feel effortless, connecting curious people with
              extraordinary places and the communities that make them special.
            </p>
          </div>
          <div>
            <span className="eyebrow">The world we imagine</span>
            <h2>
              A little closer. <br />
              <em>A little more connected.</em>
            </h2>
            <p>
              A world where travel builds understanding, where independent hosts thrive, and where
              coming home means bringing a broader perspective with you.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            centered
            eyebrow="The things we won't compromise on"
            title={
              <>
                Beautiful journeys begin <br />
                <em>with thoughtful choices.</em>
              </>
            }
          />
          <div className="philosophy-grid">
            {[
              {
                Icon: Compass,
                title: "Curiosity comes first",
                text: "We look past the obvious, finding the small discoveries and unexpected connections that make a place feel real.",
              },
              {
                Icon: HeartHandshake,
                title: "People make the place",
                text: "Local hosts, independent stays, and personal recommendations bring a warmth that an itinerary alone cannot.",
              },
              {
                Icon: Leaf,
                title: "A more considered pace",
                text: "Smaller groups, less rushing, and a genuine respect for the places and people we are privileged to encounter.",
              },
            ].map(({ Icon, title, text }) => (
              <Reveal key={title}>
                <Icon size={32} strokeWidth={1.15} />
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="about-stats">
        <div className="container">
          <span className="eyebrow">A small collection. A world of possibilities.</span>
          <div className="stats-grid">
            <AnimatedCounter value={18} label="Extraordinary destinations" />
            <AnimatedCounter value={18} label="Thoughtful demo journeys" />
            <AnimatedCounter value={8} label="Ways to see the world" />
            <AnimatedCounter value={1} label="Beautiful planet to explore" />
          </div>
          <p className="section-note">Collection statistics for this editable frontend template.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The people behind the possibilities"
            title={
              <>
                Travelers at heart. <br />
                <em>Story-makers by nature.</em>
              </>
            }
            description="A sample team united by a love of the world, and a desire to see it differently."
          />
          <div className="team-grid">
            {team.map((person, index) => (
              <Reveal key={person.name} className="team-member">
                <div className={`team-monogram team-monogram-${index}`}>
                  <Compass strokeWidth={0.5} />
                  <span>{person.initials}</span>
                </div>
                <h3>{person.name}</h3>
                <span className="team-role">{person.role}</span>
                <p>{person.bio}</p>
              </Reveal>
            ))}
          </div>
          <p className="section-note left">
            Team names and profiles are fictional demo content. Replace with your own people and
            photography.
          </p>
        </div>
      </section>
      <TestimonialCarousel />
      <CTASection />
    </>
  );
}
