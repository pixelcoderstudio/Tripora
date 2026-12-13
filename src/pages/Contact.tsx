import { Link } from "react-router-dom";
import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { site } from "../data/site";
import { faqs } from "../data/faqs";
import { useSEO } from "../hooks/useSEO";
import { ArrowUpRightIcon, PageHero, SectionHeading } from "../components/ui";
import { ContactForm } from "../components/ContactForm";
import { FAQAccordion } from "../components/FAQAccordion";

export default function Contact() {
  useSEO(
    "Let's Talk Travel",
    "Dreaming of somewhere? Preview a personal travel enquiry with Tripora. Frontend demo form with no messages sent.",
  );
  return (
    <>
      <PageHero
        eyebrow="A little conversation. A world of possibilities."
        title={
          <>
            Where are you <br />
            <em>dreaming of going?</em>
          </>
        }
        description="A question, a daydream, or the beginning of something beautiful. We'd love to hear your story."
        image="/images/maldives-beach.jpg"
      />
      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-info">
            <span className="eyebrow">Let's talk travel</span>
            <h2>
              Good journeys begin <br />
              <em>with a connection.</em>
            </h2>
            <p>Tell us what you love. We'll help you imagine what comes next.</p>
            <div className="contact-info-item">
              <Mail size={21} strokeWidth={1.3} />
              <div>
                <span>A note in our inbox</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <small>Reserved example address, not a monitored inbox.</small>
              </div>
            </div>
            <div className="contact-info-item">
              <Phone size={21} strokeWidth={1.3} />
              <div>
                <span>A friendly conversation</span>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                <small>Fictional sample telephone number.</small>
              </div>
            </div>
            <div className="contact-info-item">
              <MapPin size={21} strokeWidth={1.3} />
              <div>
                <span>Our sample London studio</span>
                <p>{site.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  View the sample location
                  <ArrowUpRightIcon size={15} />
                </a>
              </div>
            </div>
            <div className="contact-info-item">
              <Clock3 size={21} strokeWidth={1.3} />
              <div>
                <span>A good time to reach out</span>
                <p>{site.hours}</p>
                <small>Example office hours. Replace with your own.</small>
              </div>
            </div>
            <div className="contact-socials">
              <span className="eyebrow">A little everyday inspiration</span>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Instagram
                <ArrowUpRightIcon size={16} />
              </a>
              <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
                Pinterest
                <ArrowUpRightIcon size={16} />
              </a>
              <small>Sample social links. Add your own brand profiles.</small>
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>
      <section className="section section-tinted">
        <div className="container contact-faq">
          <SectionHeading
            eyebrow="A little helpful advice"
            title={
              <>
                Before you ask, <br />
                <em>we might have the answer.</em>
              </>
            }
            to="/faq"
            link="All your questions"
          />
          <FAQAccordion items={[faqs[0], faqs[3], faqs[6], faqs[14]]} />
          <Link to="/tours" className="text-link">
            In the meantime, keep dreaming
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
