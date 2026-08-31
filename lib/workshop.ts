export const workshop = {
  slug: "building-better-web-apps",
  title: "Building Better Web Apps",
  date: "Saturday, October 18, 2026",
  time: "10:00 AM – 4:00 PM IST",
  location: "Online · Live and hands-on",
  price: 4900,
  currency: "inr",
  description: "A practical, small-group workshop for developers ready to design, ship, and scale polished web products.",
};

export const formattedPrice = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: workshop.currency.toUpperCase(),
  maximumFractionDigits: 0,
}).format(workshop.price);
