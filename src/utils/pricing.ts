import type { BookingOptions, Tour } from "../data/types";
import { bookingExtras, roomOptions } from "../data/site";

export function calculatePrice(tour: Tour, options: BookingOptions) {
  const adultSubtotal = tour.price * options.adults;
  const childRate = Math.round(tour.price * 0.6);
  const childSubtotal = childRate * options.children;
  const roomSubtotal = roomOptions.find((room) => room.id === options.room)?.price ?? 0;
  const extrasSubtotal = bookingExtras.reduce(
    (total, extra) =>
      total +
      (options.extras.includes(extra.id)
        ? extra.price * (extra.id === "dinner" ? options.adults + options.children : 1)
        : 0),
    0,
  );
  return {
    adultSubtotal,
    childRate,
    childSubtotal,
    roomSubtotal,
    extrasSubtotal,
    total: adultSubtotal + childSubtotal + roomSubtotal + extrasSubtotal,
  };
}
