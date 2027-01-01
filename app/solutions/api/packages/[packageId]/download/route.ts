import { NextResponse } from "next/server";

import { latestReleaseUrl, resolveLatestDownload } from "@/lib/latest-release";
import { getAllProducts } from "@/lib/products";

/**
 * Sends the visitor to the package in the newest GitHub release, whose file
 * name contains the version. Falls back to the release page.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ packageId: string }> }
) {
  const { packageId } = await context.params;
  const product = getAllProducts().find(
    (item) => item.releasePackage?.id === packageId
  );

  if (!product?.releasePackage) {
    return NextResponse.json({ error: "Package not found" }, { status: 404 });
  }

  const url = await resolveLatestDownload(product, product.releasePackage);
  return NextResponse.redirect(url ?? latestReleaseUrl(product), {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
