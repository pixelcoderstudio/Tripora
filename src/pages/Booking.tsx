import { scrollToSection } from "../utils/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Download, Info } from "lucide-react";
import { getTour, tours } from "../data/tours";
import { bookingExtras, roomOptions } from "../data/site";
import type { BookingOptions } from "../data/types";
import { useSEO } from "../hooks/useSEO";
import { BookingSummary } from "../components/BookingSummary";
import { DateSelector, TravelerCounter } from "../components/SearchPanel";
import { Breadcrumb } from "../components/ui";
import { calculatePrice } from "../utils/pricing";
import { displayDate, money, parseDate, today } from "../utils/format";
import NotFound from "./NotFound";

function downloadItinerary(content: string, name: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `tripora-${name}-demo.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Booking() {
  const { slug = "" } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const tour = getTour(slug);
  useSEO(
    tour ? `Plan ${tour.name} - Demo Booking` : "Journey Not Found",
    "Personalize your Tripora journey with a live sample price calculator. This frontend demo does not create reservations or collect payments.",
  );
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<Date | null>(() => {
    const parsed = parseDate(params.get("date"));
    return parsed && parsed >= today() ? parsed : null;
  });
  const [options, setOptions] = useState<BookingOptions>(() => {
    const adults = Math.min(
      tour?.groupSize ?? 12,
      Math.max(1, Number.parseInt(params.get("adults") ?? "2", 10) || 2),
    );
    return {
      adults,
      children: Math.min(
        (tour?.groupSize ?? 12) - adults,
        Math.max(0, Number.parseInt(params.get("children") ?? "0", 10) || 0),
      ),
      room: "classic",
      extras: [],
    };
  });
  const [traveler, setTraveler] = useState({
    name: "",
    email: "",
    phone: "",
    requests: "",
    consent: false,
  });
  const [error, setError] = useState("");
  if (!tour) return <NotFound />;
  const price = calculatePrice(tour, options);
  const changeStep = (next: number) => {
    setStep(next);
    setError("");
    scrollToSection("booking-start");
  };
  const toggleExtra = (id: string) =>
    setOptions((previous) => ({
      ...previous,
      extras: previous.extras.includes(id)
        ? previous.extras.filter((extra) => extra !== id)
        : [...previous.extras, id],
    }));
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!date || date < today()) {
      setError("Please choose a valid travel date, today or later.");
      return;
    }
    if (step === 1) {
      changeStep(2);
      return;
    }
    if (traveler.name.trim().length < 2) {
      setError("Please enter your full name (at least two characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(traveler.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (
      !/^[+\d\s().-]{7,24}$/.test(traveler.phone) ||
      traveler.phone.replace(/\D/g, "").length < 7
    ) {
      setError("Please enter a valid phone number with at least seven digits.");
      return;
    }
    if (!traveler.consent) {
      setError("Please confirm that you understand this is a demo.");
      return;
    }
    changeStep(3);
  };
  const itinerary = `TRIPORA - DEMO ITINERARY\n\nNOT A RESERVATION. NO PAYMENT HAS BEEN TAKEN.\nConnect a booking provider to enable real reservations.\n\n${tour.name}\n${tour.destination}, ${tour.country}\nDate: ${displayDate(date)}\nDuration: ${tour.duration} days\nTravelers: ${options.adults} adults, ${options.children} children\nRoom: ${roomOptions.find((room) => room.id === options.room)?.name}\nExtras: ${
    bookingExtras
      .filter((extra) => options.extras.includes(extra.id))
      .map((extra) => extra.name)
      .join(", ") || "None"
  }\nSample estimate: ${money(price.total)} USD\n\n${tour.itinerary.map((day, index) => `DAY ${index + 1}: ${day.title}\n${day.description}`).join("\n\n")}\n\nAll prices, activities, and accommodation are illustrative. Check official travel requirements before real travel.`;
  return (
    <section className="booking-page">
      <div className="container">
        <Breadcrumb
          items={[
            { label: "Journeys", to: "/tours" },
            { label: tour.name, to: `/tours/${tour.id}` },
            { label: "Your journey" },
          ]}
        />
        <div className="booking-page-heading" id="booking-start">
          <span className="eyebrow">A beautiful possibility</span>
          <h1>
            {step === 3 ? (
              <>
                Your next chapter, <em>imagined.</em>
              </>
            ) : (
              <>
                Make this journey <em>yours.</em>
              </>
            )}
          </h1>
          <p>
            {step === 3
              ? "A little daydream, brought to life. Here is your personalized demo itinerary."
              : "The right place. Your favorite people. A few thoughtful details."}
          </p>
        </div>
        <ol className="booking-steps" aria-label="Booking progress">
          {["Your journey", "Your details", "Demo confirmation"].map((label, index) => (
            <li
              key={label}
              className={step === index + 1 ? "active" : step > index + 1 ? "complete" : ""}
              aria-current={step === index + 1 ? "step" : undefined}
            >
              <span>{step > index + 1 ? <Check size={15} /> : `0${index + 1}`}</span>
              {label}
            </li>
          ))}
        </ol>
        {step === 3 ? (
          <div className="confirmation-layout">
            <div className="confirmation-content">
              <CheckCircle2 size={54} strokeWidth={1.15} />
              <span className="eyebrow">Demo preview complete</span>
              <h2>
                Your itinerary is ready, <br />
                <em>{traveler.name.trim().split(" ")[0]}.</em>
              </h2>
              <div className="demo-notice strong-notice">
                <Info size={21} />
                <div>
                  <strong>This is not a reservation.</strong>
                  <p>
                    No booking has been made, no confirmation email has been sent, and no payment
                    has been taken. Website owners must connect their own booking service to enable
                    real reservations.
                  </p>
                </div>
              </div>
              <p>
                You can download this sample itinerary to keep the inspiration close. All prices and
                arrangements are illustrative and subject to replacement by a real travel provider.
              </p>
              <div className="confirmation-actions">
                <button
                  className="button button-primary"
                  onClick={() => downloadItinerary(itinerary, tour.destinationId)}
                >
                  <Download size={17} />
                  Download demo itinerary
                </button>
                <Link to="/tours" className="text-link">
                  Plan another journey
                  <ArrowRight size={17} />
                </Link>
              </div>
              <button className="text-link" onClick={() => changeStep(1)}>
                <ArrowLeft size={16} />
                Edit this demo itinerary
              </button>
            </div>
            <BookingSummary tour={tour} options={options} date={date} />
          </div>
        ) : (
          <div className="booking-layout">
            <form className="booking-form" onSubmit={submit}>
              <div className="demo-notice">
                <Info size={19} />
                <p>
                  This is a frontend demo. Your details stay in this browser session. No
                  reservation, payment, or email will be made.
                </p>
              </div>
              {step === 1 ? (
                <>
                  <fieldset>
                    <legend>
                      <span>01</span>The beautiful details
                    </legend>
                    <label className="form-field">
                      <span>Your journey</span>
                      <select
                        value={tour.id}
                        onChange={(event) => navigate(`/booking/${event.target.value}`)}
                      >
                        {tours.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="form-field">
                      <label htmlFor="booking-date">
                        When would you like to go? <span className="required">*</span>
                      </label>
                      <DateSelector
                        value={date}
                        onChange={(value) => {
                          setDate(value);
                          setError("");
                        }}
                        id="booking-date"
                        required
                      />
                      <small>Future dates are for planning only, not live availability.</small>
                    </div>
                    <div className="booking-travelers">
                      <TravelerCounter
                        label="Adults"
                        description="Ages 12 and above"
                        value={options.adults}
                        min={1}
                        max={tour.groupSize - options.children}
                        onChange={(adults) => setOptions({ ...options, adults })}
                      />
                      <TravelerCounter
                        label="Children"
                        description="Ages 2 - 11. 60% of the adult price."
                        value={options.children}
                        max={tour.groupSize - options.adults}
                        onChange={(children) => setOptions({ ...options, children })}
                      />
                    </div>
                    <small className="muted">
                      A small-group journey, with up to {tour.groupSize} travelers.
                    </small>
                  </fieldset>
                  <fieldset>
                    <legend>
                      <span>02</span>A place to unwind
                    </legend>
                    <p className="form-section-description">
                      Choose your sample room category. Upgrades are charged once per booking.
                    </p>
                    <div className="room-options">
                      {roomOptions.map((room) => (
                        <label
                          key={room.id}
                          className={`choice-option ${options.room === room.id ? "selected" : ""}`}
                        >
                          <input
                            type="radio"
                            name="room"
                            value={room.id}
                            checked={options.room === room.id}
                            onChange={() => setOptions({ ...options, room: room.id })}
                          />
                          <span>
                            <strong>{room.name}</strong>
                            <small>{room.description}</small>
                          </span>
                          <b>{room.price ? `+${money(room.price)}` : "Included"}</b>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend>
                      <span>03</span>A little something extra
                    </legend>
                    <p className="form-section-description">
                      Small details that make a journey your own.
                    </p>
                    {bookingExtras.map((extra) => (
                      <label
                        className={`choice-option ${options.extras.includes(extra.id) ? "selected" : ""}`}
                        key={extra.id}
                      >
                        <input
                          type="checkbox"
                          checked={options.extras.includes(extra.id)}
                          onChange={() => toggleExtra(extra.id)}
                        />
                        <span>
                          <strong>{extra.name}</strong>
                          <small>{extra.description}</small>
                        </span>
                        <b>
                          +{money(extra.price)}
                          <small>{extra.id === "dinner" ? "/ person" : "/ group"}</small>
                        </b>
                      </label>
                    ))}
                  </fieldset>
                </>
              ) : (
                <>
                  <fieldset>
                    <legend>
                      <span>01</span>Let's get to know you
                    </legend>
                    <p className="form-section-description">
                      For this preview, use sample details. Nothing is sent or stored permanently.
                    </p>
                    <label className="form-field">
                      <span>
                        Full name <span className="required">*</span>
                      </span>
                      <input
                        autoComplete="name"
                        required
                        minLength={2}
                        maxLength={100}
                        value={traveler.name}
                        onChange={(event) => setTraveler({ ...traveler, name: event.target.value })}
                        placeholder="Alex Morgan"
                      />
                    </label>
                    <div className="form-row">
                      <label className="form-field">
                        <span>
                          Email address <span className="required">*</span>
                        </span>
                        <input
                          autoComplete="email"
                          type="email"
                          required
                          maxLength={120}
                          value={traveler.email}
                          onChange={(event) =>
                            setTraveler({
                              ...traveler,
                              email: event.target.value,
                            })
                          }
                          placeholder="alex@example.com"
                        />
                      </label>
                      <label className="form-field">
                        <span>
                          Phone number <span className="required">*</span>
                        </span>
                        <input
                          autoComplete="tel"
                          type="tel"
                          required
                          minLength={7}
                          maxLength={24}
                          value={traveler.phone}
                          onChange={(event) =>
                            setTraveler({
                              ...traveler,
                              phone: event.target.value,
                            })
                          }
                          placeholder="+44 7700 900123"
                        />
                      </label>
                    </div>
                    <label className="form-field">
                      <span>
                        Anything we should know? <small>Optional</small>
                      </span>
                      <textarea
                        rows={5}
                        maxLength={1500}
                        value={traveler.requests}
                        onChange={(event) =>
                          setTraveler({
                            ...traveler,
                            requests: event.target.value,
                          })
                        }
                        placeholder="Dietary preferences, accessibility requirements, or a special occasion..."
                      />
                    </label>
                    <label className="consent-field">
                      <input
                        type="checkbox"
                        required
                        checked={traveler.consent}
                        onChange={(event) =>
                          setTraveler({
                            ...traveler,
                            consent: event.target.checked,
                          })
                        }
                      />
                      <span>
                        I understand this is a demo. No reservation will be created, no message will
                        be sent, and no payment will occur.
                      </span>
                    </label>
                  </fieldset>
                </>
              )}
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <div className="booking-form-actions">
                {step === 2 ? (
                  <button type="button" className="text-link" onClick={() => changeStep(1)}>
                    <ArrowLeft size={16} />
                    Edit your journey
                  </button>
                ) : (
                  <Link className="text-link" to={`/tours/${tour.id}`}>
                    <ArrowLeft size={16} />
                    Back to the journey
                  </Link>
                )}
                <button type="submit" className="button button-primary">
                  {step === 1 ? "Continue to your details" : "Create demo itinerary"}
                  <ArrowRight size={17} />
                </button>
              </div>
            </form>
            <div className="booking-aside">
              <BookingSummary tour={tour} options={options} date={date} />
              <Link className="booking-help" to="/faq">
                A question before you go? Explore our FAQs
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
