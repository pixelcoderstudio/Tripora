import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import {
  CalendarDays,
  ChevronDown,
  Compass,
  MapPin,
  Minus,
  Plus,
  Search,
  UsersRound,
} from "lucide-react";
import { categories } from "../data/site";
import { destinations } from "../data/destinations";
import { dateKey, today } from "../utils/format";

export function DateSelector({
  value,
  onChange,
  id = "travel-date",
  required = false,
}: {
  value: Date | null;
  onChange: (date: Date | null) => void;
  id?: string;
  required?: boolean;
}) {
  return (
    <DatePicker
      id={id}
      selected={value}
      onChange={onChange}
      minDate={today()}
      dateFormat="MMM d, yyyy"
      placeholderText="Choose your date"
      className="date-input"
      required={required}
      autoComplete="off"
      showPopperArrow={false}
      popperPlacement="bottom-start"
    />
  );
}

export function TravelerCounter({
  label,
  description,
  value,
  onChange,
  min = 0,
  max = 12,
}: {
  label: string;
  description?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="traveler-counter">
      <div>
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </div>
      <div className="counter-controls">
        <button
          type="button"
          disabled={value <= min}
          aria-label={`Decrease ${label.toLowerCase()}`}
          onClick={() => onChange(value - 1)}
        >
          <Minus size={14} />
        </button>
        <output aria-live="polite" aria-label={`Number of ${label.toLowerCase()}`}>
          {value}
        </output>
        <button
          type="button"
          disabled={value >= max}
          aria-label={`Increase ${label.toLowerCase()}`}
          onClick={() => onChange(value + 1)}
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export function SearchPanel() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [category, setCategory] = useState("");
  const [showTravelers, setShowTravelers] = useState(false);
  const travelerTrigger = useRef<HTMLButtonElement>(null);
  return (
    <section className="search-section" id="find-your-journey">
      <div className="container">
        <form
          className="search-panel"
          onSubmit={(event) => {
            event.preventDefault();
            const params = new URLSearchParams();
            if (destination.trim()) params.set("q", destination.trim());
            if (date) params.set("date", dateKey(date));
            if (category) params.set("category", category);
            params.set("adults", String(adults));
            params.set("children", String(children));
            navigate(`/tours?${params}`);
          }}
        >
          <div className="search-panel-field destination-field">
            <MapPin size={20} strokeWidth={1.5} />
            <div>
              <label htmlFor="destination-search">Where to?</label>
              <input
                id="destination-search"
                list="destination-options"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                placeholder="Find your somewhere"
                autoComplete="off"
              />
              <datalist id="destination-options">
                {destinations.map((item) => (
                  <option value={item.name} key={item.id}>
                    {item.country}
                  </option>
                ))}
              </datalist>
            </div>
          </div>
          <div className="search-panel-field">
            <CalendarDays size={20} strokeWidth={1.5} />
            <div>
              <label htmlFor="home-travel-date">When?</label>
              <DateSelector value={date} onChange={setDate} id="home-travel-date" />
            </div>
          </div>
          <div
            className="search-panel-field traveler-field"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setShowTravelers(false);
                travelerTrigger.current?.focus();
              }
            }}
            onBlur={(event) => {
              if (
                event.relatedTarget &&
                !event.currentTarget.contains(event.relatedTarget as Node)
              ) {
                setShowTravelers(false);
              }
            }}
          >
            <UsersRound size={20} strokeWidth={1.5} />
            <div>
              <span className="field-label">Who's coming?</span>
              <button
                type="button"
                className="traveler-trigger"
                ref={travelerTrigger}
                aria-expanded={showTravelers}
                aria-controls="home-travelers"
                onClick={() => setShowTravelers(!showTravelers)}
              >
                {adults + children} travelers
                <ChevronDown size={14} />
              </button>
            </div>
            {showTravelers && (
              <>
                <button
                  className="popover-backdrop"
                  type="button"
                  tabIndex={-1}
                  aria-label="Close traveler selector"
                  onClick={() => setShowTravelers(false)}
                />
                <div
                  id="home-travelers"
                  className="traveler-popover"
                  role="group"
                  aria-label="Traveler counts"
                >
                  <TravelerCounter
                    label="Adults"
                    description="Ages 12 and above"
                    value={adults}
                    min={1}
                    max={12 - children}
                    onChange={setAdults}
                  />
                  <TravelerCounter
                    label="Children"
                    description="Ages 2 - 11"
                    value={children}
                    max={12 - adults}
                    onChange={setChildren}
                  />
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => {
                      setShowTravelers(false);
                      travelerTrigger.current?.focus();
                    }}
                  >
                    All set
                  </button>
                </div>
              </>
            )}
          </div>
          <div className="search-panel-field category-field">
            <Compass size={20} strokeWidth={1.5} />
            <div>
              <label htmlFor="home-travel-category">Your travel style</label>
              <select
                id="home-travel-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="">A little of everything</option>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
          <button type="submit" className="button button-primary search-submit">
            <Search size={18} />
            <span>Find my journey</span>
          </button>
        </form>
        <div className="search-footnote">
          <span>Extraordinary places. Thoughtfully curated.</span>
          <span>Your next chapter is waiting.</span>
        </div>
      </div>
    </section>
  );
}
