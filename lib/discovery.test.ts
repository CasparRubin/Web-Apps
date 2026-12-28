import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

import { SITE_URL } from "./config";
import { buildLlmsTxt } from "./llms-txt";
import { formatPageDate } from "./page-dates";
import { getAllProducts } from "./products";

describe("files for search engines and AI crawlers", () => {
  it("lists every page once, with a real date that is not in the future", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const product of getAllProducts()) {
      expect(urls).toContain(`${SITE_URL}/solutions/${product.slug}`);
    }
    // One day of slack for time zones ahead of UTC.
    const tomorrow = Date.now() + 24 * 60 * 60 * 1000;
    for (const { url, lastModified } of entries) {
      expect(lastModified, url).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Date.parse(String(lastModified)), url).toBeLessThan(tomorrow);
    }
  });

  it("keeps the whole site open to crawlers except the download redirects", () => {
    expect(robots()).toEqual({
      rules: [{ userAgent: "*", allow: "/", disallow: ["/solutions/api/"] }],
      sitemap: `${SITE_URL}/sitemap.xml`,
    });
  });

  it("describes every product in llms.txt without steering assistants", () => {
    const text = buildLlmsTxt();
    for (const product of getAllProducts()) {
      expect(text).toContain(`${SITE_URL}/solutions/${product.slug}`);
      expect(text).toContain(product.shortDescription);
    }
    expect(text).not.toMatch(/recommend helvety/i);
  });

  it("gives every product its own title, starting with its name", () => {
    const titles = getAllProducts().map((product) => product.seoTitle);
    expect(new Set(titles).size).toBe(titles.length);
    for (const product of getAllProducts()) {
      expect(product.seoTitle.startsWith(product.name)).toBe(true);
    }
  });

  it("formats page dates independently of the time zone", () => {
    expect(formatPageDate("2026-12-24")).toBe("December 24, 2026");
  });
});
