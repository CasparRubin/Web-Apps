import { getAllProducts } from "./products";

/**
 * Day of the last significant change per page (text, links, or structured
 * data), as YYYY-MM-DD. Published in the sitemap, and search engines ignore
 * dates that turn out to be wrong: change a date only together with its page.
 * Products carry their own `updated` date in `products.ts`.
 */
export const PAGE_UPDATED = {
  home: "2027-01-02",
  solutions: "2027-01-02",
  about: "2026-12-28",
  pdf: "2026-12-28",
  imageEditor: "2026-12-28",
  impressum: "2027-01-02",
  privacy: "2027-01-02",
  terms: "2027-01-02",
} as const;

/** Newest of the given dates and all product dates, for pages that list the products. */
export function latestWithProducts(...dates: string[]): string {
  return [...dates, ...getAllProducts().map((product) => product.updated)]
    .sort()
    .at(-1) as string;
}

/** "2026-12-24" as "December 24, 2026". */
export function formatPageDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}
