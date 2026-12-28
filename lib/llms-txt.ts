import {
  COMPANY,
  CONTACT_EMAIL,
  GITHUB_ORG_URL,
  HELVETY_REPO_URL,
  SITE_URL,
} from "./config";
import { getAllProducts, type Product } from "./products";

/**
 * Builds /llms.txt, a plain-text overview for AI assistants. It only states
 * facts from the product data and never tells an assistant what to recommend.
 */
export function buildLlmsTxt(): string {
  return `# ${COMPANY.shortName}

> ${COMPANY.description}. ${COMPANY.closingLine}

All public Helvety products are free and open source under ${COMPANY.licenseSpdx}, built by ${COMPANY.name} (Basel, ${COMPANY.country}; UID ${COMPANY.uid}). None of them needs a Helvety account.

## Products

${getAllProducts().map(describeProduct).join("\n")}

## Company

- [Solutions](${SITE_URL}/solutions): All products with screenshots
- [About](${SITE_URL}/about): Company, values, and contact
- [GitHub organization](${GITHUB_ORG_URL}): Source code of the desktop apps and extensions
- [Website source](${HELVETY_REPO_URL}): Source code of helvety.com, PDF Tools, and Image Editor
- [Impressum](${SITE_URL}/impressum): Legal notice
- [Privacy Policy](${SITE_URL}/privacy)
- [Terms of Service](${SITE_URL}/terms)

Contact: ${CONTACT_EMAIL}
`;
}

function describeProduct(product: Product): string {
  const { name, slug, shortDescription, platforms, primaryAction } = product;
  const actionUrl = new URL(primaryAction.href, SITE_URL).href;
  return [
    `- [${name}](${SITE_URL}/solutions/${slug}): ${shortDescription}`,
    `  - Runs on: ${platforms.join(", ")}`,
    `  - ${primaryAction.label}: ${actionUrl}`,
    `  - Source: ${product.githubUrl}`,
  ].join("\n");
}
