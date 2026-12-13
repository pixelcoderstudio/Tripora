import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock3, Info, UsersRound } from "lucide-react";
import type { BookingOptions, Tour } from "../data/types";
import { displayDate, money } from "../utils/format";
import { calculatePrice } from "../utils/pricing";
import { ArrowUpRightIcon } from "./ui";

export function PriceCalculator({ tour, options }: { tour: Tour; options: BookingOptions }) {
  const price = calculatePrice(tour, options);
  return (
    <div className="price-calculator" aria-live="polite" aria-atomic="true">
      <dl>
        <div>
          <dt>
            {options.adults} {options.adults === 1 ? "adult" : "adults"}{" "}
            <span>x {money(tour.price)}</span>
          </dt>
          <dd>{money(price.adultSubtotal)}</dd>
        </div>
        {options.children > 0 && (
          <div>
            <dt>
              {options.children} {options.children === 1 ? "child" : "children"}{" "}
              <span>x {money(price.childRate)}</span>
            </dt>
            <dd>{money(price.childSubtotal)}</dd>
          </div>
        )}
        <div>
          <dt>Room upgrade</dt>
          <dd>{price.roomSubtotal ? money(price.roomSubtotal) : "Included"}</dd>
        </div>
        <div>
          <dt>Optional experiences</dt>
          <dd>{price.extrasSubtotal ? money(price.extrasSubtotal) : "None selected"}</dd>
        </div>
        <div className="price-total">
          <dt>
            Total estimate<small>USD / Sample prices</small>
          </dt>
          <dd data-testid="booking-total">{money(price.total)}</dd>
        </div>
      </dl>
      <p className="price-note">No charge. No reservation. Just a beautiful possibility.</p>
    </div>
  );
}

export function BookingSummary({
  tour,
  options,
  date,
  children,
  query = "",
}: {
  tour: Tour;
  options?: BookingOptions;
  date?: Date | null;
  children?: ReactNode;
  query?: string;
}) {
  return (
    <aside className="booking-summary">
      <span className="eyebrow">Your next chapter</span>
      <img
        src={tour.image}
        alt={`${tour.destination}, your selected destination`}
        className="summary-image"
      />
      <span className="summary-destination">
        {tour.destination}, {tour.country}
      </span>
      <h2>{tour.name}</h2>
      <div className="summary-facts">
        <span>
          <Clock3 size={16} />
          {tour.duration} beautiful days
        </span>
        <span>
          <UsersRound size={16} />
          {options
            ? `${options.adults + options.children} travelers`
            : `Up to ${tour.groupSize} travelers`}
        </span>
        {date && (
          <span>
            <CalendarDays size={16} />
            {displayDate(date)}
          </span>
        )}
      </div>
      {options ? (
        <PriceCalculator tour={tour} options={options} />
      ) : (
        <>
          <div className="summary-from">
            <span>From</span>
            <strong>
              {money(tour.price)}
              <small> / person</small>
            </strong>
            {tour.originalPrice && (
              <small className="original-price">
                Sample standard price {money(tour.originalPrice)}
              </small>
            )}
            <p>Illustrative price in USD. International flights excluded.</p>
          </div>
          <Link to={`/booking/${tour.id}${query}`} className="button button-primary full-width">
            Make this journey yours
            <ArrowUpRightIcon />
          </Link>
        </>
      )}
      {children}
      <div className="summary-demo-note">
        <Info size={17} />
        <p>A frontend booking preview. No real reservation or payment occurs.</p>
      </div>
    </aside>
  );
}
