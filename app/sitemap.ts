import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/config";
import { latestWithProducts, PAGE_UPDATED } from "@/lib/page-dates";
import { getAllProducts } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: latestWithProducts(PAGE_UPDATED.home) },
    {
      url: `${SITE_URL}/solutions`,
      lastModified: latestWithProducts(PAGE_UPDATED.solutions),
    },
    ...getAllProducts().map((product) => ({
      url: `${SITE_URL}/solutions/${product.slug}`,
      lastModified: product.updated,
      images: product.tour.map((item) => `${SITE_URL}${item.image.src}`),
    })),
    { url: `${SITE_URL}/pdf`, lastModified: PAGE_UPDATED.pdf },
    { url: `${SITE_URL}/image-editor`, lastModified: PAGE_UPDATED.imageEditor },
    { url: `${SITE_URL}/about`, lastModified: PAGE_UPDATED.about },
    { url: `${SITE_URL}/impressum`, lastModified: PAGE_UPDATED.impressum },
    { url: `${SITE_URL}/privacy`, lastModified: PAGE_UPDATED.privacy },
    { url: `${SITE_URL}/terms`, lastModified: PAGE_UPDATED.terms },
  ];
}
