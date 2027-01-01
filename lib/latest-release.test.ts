import { afterEach, describe, expect, it, vi } from "vitest";

import { resolveLatestDownload } from "./latest-release";
import { getAllProducts } from "./products";

const product = { githubUrl: "https://github.com/example/app" };
const download = { file: "App_{version}_x64-setup.exe" };

function mockGitHub(location: string | null, assetStatus = 302) {
  const fetchMock = vi.fn(async (url: string) =>
    url.endsWith("/releases/latest")
      ? new Response(null, {
          status: 302,
          headers: location ? { location } : {},
        })
      : new Response(null, { status: assetStatus })
  );
  vi.stubGlobal("fetch", fetchMock);
}

afterEach(() => vi.unstubAllGlobals());

describe("latest release downloads", () => {
  it("follows whichever version GitHub marks as latest", async () => {
    for (const version of ["0.9.0", "1.12.3"]) {
      mockGitHub(`${product.githubUrl}/releases/tag/v${version}`);
      expect(await resolveLatestDownload(product, download)).toBe(
        `${product.githubUrl}/releases/download/v${version}/App_${version}_x64-setup.exe`
      );
    }
  });

  it("links the SPO Explorer button to the four-part release package", async () => {
    const spo = getAllProducts().find(
      (item) => item.slug === "helvety-spo-explorer"
    );
    if (!spo?.releasePackage) throw new Error("Missing SPO Explorer package");
    expect(spo.primaryAction.href).toBe(
      `/solutions/api/packages/${spo.releasePackage.id}/download`
    );
    mockGitHub(`${spo.githubUrl}/releases/tag/v2.3.0.8`);
    expect(await resolveLatestDownload(spo, spo.releasePackage)).toBe(
      `${spo.githubUrl}/releases/download/v2.3.0.8/helvety-spo-explorer-2.3.0.8.sppkg`
    );
  });

  it("returns null when the file or the release is missing", async () => {
    mockGitHub(`${product.githubUrl}/releases/tag/v1.0.0`, 404);
    expect(await resolveLatestDownload(product, download)).toBeNull();
    mockGitHub(null);
    expect(await resolveLatestDownload(product, download)).toBeNull();
  });

  it("returns null when GitHub cannot be reached", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect(await resolveLatestDownload(product, download)).toBeNull();
  });

  it("offers Screen Tools and Maguna for Windows, macOS, and Linux", () => {
    const products = getAllProducts().filter((item) => item.downloads);
    expect(products.map((item) => item.slug)).toEqual([
      "helvety-screen-tools",
      "maguna",
    ]);
    for (const { downloads = [] } of products) {
      expect(downloads.map((item) => item.platform)).toEqual([
        "windows",
        "macos",
        "linux",
      ]);
      for (const { file } of downloads) expect(file).toContain("{version}");
    }
  });
});
