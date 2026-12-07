export const categories = [
  {
    slug: "software",
    name: "Software",
    description:
      "Published prices and plan limits for lawn and field-service software. A missing price is marked not published.",
  },
  {
    slug: "insurance",
    name: "Insurance",
    description:
      "Coverage types and the prices or exclusions carriers print for pressure washing, detailing, and cleaning.",
  },
  {
    slug: "financing",
    name: "Financing",
    description:
      "Time in business, credit, and revenue minimums lenders publish for equipment financing in the first year.",
  },
  {
    slug: "startup-costs",
    name: "Startup Costs",
    description:
      "Itemized equipment prices from the maker's own page. No averaged startup-cost total.",
  },
] as const;

export const trades = [
  {
    slug: "lawn-care",
    name: "Lawn Care",
    description:
      "Guides tagged for a lawn care business: software, equipment prices, and the other year-one notes that apply.",
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing",
    description:
      "Guides tagged for a pressure washing business, including the insurance page and shared software notes.",
  },
  {
    slug: "cleaning",
    name: "Cleaning",
    description:
      "Guides tagged for a house cleaning or janitorial business, including insurance and janitorial bonds.",
  },
  {
    slug: "mobile-detailing",
    name: "Mobile Detailing",
    description:
      "Guides tagged for a mobile detailing business, including garagekeepers coverage and shared software notes.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];
export type TradeSlug = (typeof trades)[number]["slug"];

export function categoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function tradeBySlug(slug: string) {
  return trades.find((trade) => trade.slug === slug);
}
