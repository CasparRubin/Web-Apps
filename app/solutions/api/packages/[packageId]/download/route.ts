import { NextResponse } from "next/server";

import { latestReleaseUrl, resolveLatestDownload } from "@/lib/latest-release";

const PACKAGES = new Map([
  [
    "spo-explorer",
    {
      githubUrl:
        "https://github.com/Helvety-by-Rubin/SharePoint-Online-Explorer",
      file: "helvety-spo-explorer-{version}.sppkg",
    },
  ],
]);

/**
 * Sends the visitor to the package in the newest GitHub release, whose file
 * name contains the version. Falls back to the release page.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ packageId: string }> }
) {
  const { packageId } = await context.params;
  const source = PACKAGES.get(packageId);

  if (!source) {
    return NextResponse.json({ error: "Package not found" }, { status: 404 });
  }

  const url = await resolveLatestDownload(source, source);
  return NextResponse.redirect(url ?? latestReleaseUrl(source), {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
