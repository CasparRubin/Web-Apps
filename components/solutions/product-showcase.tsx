"use client";

import {
  Check,
  Eye,
  EyeOff,
  FolderSearch,
  Globe,
  Lock,
  LockOpen,
  Sliders,
  Star,
  Type,
} from "lucide-react";
import * as React from "react";

import type { ProductId } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Interactive, code-driven miniature demos for product pages without a screenshot tour.
 * Built directly from each tool's real controls, shortcuts, and UI conventions.
 */
export function ProductShowcase({
  productId,
  className,
}: {
  productId: ProductId;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-muted/35 relative flex min-h-[300px] w-full flex-col justify-center overflow-hidden p-4 sm:aspect-[16/10] sm:p-6",
        className
      )}
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 0.75px, transparent 0.75px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[500px]">
        {productId === "helvety-power-platform-configurator" && (
          <PowerPlatformShowcase />
        )}
        {productId === "helvety-spo-explorer" && <SpoExplorerShowcase />}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Power Platform Configurator                                             */
/* -------------------------------------------------------------------------- */

function PowerPlatformShowcase() {
  const [tab, setTab] = React.useState<"automate" | "apps">("automate");
  const [designer, setDesigner] = React.useState<"classic" | "new" | "paused">(
    "classic"
  );
  const [hideSurvey, setHideSurvey] = React.useState(true);
  const [revealHidden, setRevealHidden] = React.useState(true);
  const [enableDisabled, setEnableDisabled] = React.useState(true);

  const mockUrl = React.useMemo(() => {
    if (designer === "paused") {
      return "make.powerautomate.com/flows/edit";
    }
    const params: string[] = [];
    params.push(designer === "classic" ? "v3=false" : "v3=true");
    if (hideSurvey) params.push("v3survey=false");
    return `make.powerautomate.com/flows/edit?${params.join("&")}`;
  }, [designer, hideSurvey]);

  return (
    <div className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Header tabs */}
      <div className="border-border bg-muted/40 flex items-center justify-between border-b px-3 py-2">
        <div className="flex items-center gap-1.5">
          <Sliders className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-xs font-medium">
            Extension Popup
          </span>
        </div>
        <div
          role="tablist"
          aria-label="Power Platform tab"
          className="bg-background border-border flex rounded-md border p-0.5 text-[11px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "automate"}
            onClick={() => setTab("automate")}
            className={cn(
              "rounded px-2 py-0.5 font-medium transition-colors",
              tab === "automate"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Power Automate
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "apps"}
            onClick={() => setTab("apps")}
            className={cn(
              "rounded px-2 py-0.5 font-medium transition-colors",
              tab === "apps"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Power Apps
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-3 p-3.5">
        {tab === "automate" ? (
          <>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "classic", label: "Classic Designer" },
                  { id: "new", label: "New Designer" },
                  { id: "paused", label: "Paused" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDesigner(opt.id)}
                  aria-pressed={designer === opt.id}
                  className={cn(
                    "border-border flex items-center justify-center gap-1 rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors",
                    designer === opt.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted/40 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {designer === opt.id && <Check className="size-3" />}
                  <span className="truncate">{opt.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setHideSurvey((v) => !v)}
              aria-pressed={hideSurvey}
              className="border-border bg-muted/35 hover:bg-muted/60 flex w-full items-center justify-between rounded-md border px-3 py-1.5 text-xs transition-colors"
            >
              <span className="text-foreground">Suppress v3survey prompt</span>
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 font-mono text-[10px]",
                  hideSurvey
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {hideSurvey ? "ON" : "OFF"}
              </span>
            </button>

            <div className="bg-muted/50 border-border space-y-1 rounded-md border px-2.5 py-2">
              <span className="text-muted-foreground block text-[10px]">
                Rewritten browser URL
              </span>
              <p className="text-foreground truncate font-mono text-[11px]">
                {mockUrl}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRevealHidden((v) => !v)}
                aria-pressed={revealHidden}
                className={cn(
                  "border-border flex items-center justify-between rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
                  revealHidden
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground"
                )}
              >
                <span>Reveal hidden</span>
                {revealHidden ? (
                  <Eye className="size-3.5 text-[#FF0066]" />
                ) : (
                  <EyeOff className="size-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setEnableDisabled((v) => !v)}
                aria-pressed={enableDisabled}
                className={cn(
                  "border-border flex items-center justify-between rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
                  enableDisabled
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground"
                )}
              >
                <span>Enable locked</span>
                {enableDisabled ? (
                  <LockOpen className="size-3.5 text-[#FF0066]" />
                ) : (
                  <Lock className="size-3.5" />
                )}
              </button>
            </div>

            <div className="bg-muted/40 border-border space-y-1.5 rounded-md border p-2.5 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Account Number</span>
                <span
                  className={cn(
                    "border-border rounded border px-2 py-0.5 font-mono text-[10px] transition-colors",
                    enableDisabled
                      ? "bg-background text-foreground"
                      : "bg-muted text-muted-foreground opacity-60"
                  )}
                >
                  {enableDisabled ? "ACC-4021 (editable)" : "ACC-4021 (locked)"}
                </span>
              </div>
              <div
                className={cn(
                  "flex items-center justify-between rounded px-1.5 py-1 transition-all",
                  revealHidden
                    ? "text-foreground bg-[#FF0066]/8 opacity-100"
                    : "opacity-25"
                )}
              >
                <span className="text-muted-foreground">
                  Internal Sync ID (hidden)
                </span>
                <span className="font-mono text-[10px]">
                  {revealHidden ? "Visible via Xrm" : "Hidden"}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. SPO Explorer                                                            */
/* -------------------------------------------------------------------------- */

const DEMO_SPO_SITES = [
  {
    id: "eng",
    name: "Engineering Hub",
    url: "/sites/engineering",
    initialStar: true,
  },
  {
    id: "fin",
    name: "Finance & Legal",
    url: "/sites/finance-legal",
    initialStar: true,
  },
  {
    id: "ops",
    name: "Operations Portal",
    url: "/sites/operations",
    initialStar: false,
  },
  {
    id: "hr",
    name: "People & Culture",
    url: "/sites/people",
    initialStar: false,
  },
] as const;

function highlightMatch(text: string, query: string) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.trim().toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + query.trim().length);
  const after = text.slice(idx + query.trim().length);
  return (
    <>
      {before}
      <mark className="bg-swiss-red/15 text-foreground rounded-xs px-0.5">
        {match}
      </mark>
      {after}
    </>
  );
}

function SpoExplorerShowcase() {
  const [query, setQuery] = React.useState("");
  const [starred, setStarred] = React.useState<Record<string, boolean>>({
    eng: true,
    fin: true,
    ops: false,
    hr: false,
  });

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_SPO_SITES;
    return DEMO_SPO_SITES.filter(
      (s) => s.name.toLowerCase().includes(q) || s.url.toLowerCase().includes(q)
    );
  }, [query]);

  const toggleStar = (id: string) =>
    setStarred((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="bg-card border-border overflow-hidden rounded-xl border shadow-sm">
      {/* Search header */}
      <div className="border-border bg-muted/40 flex items-center gap-2 border-b px-3 py-2">
        <FolderSearch className="text-muted-foreground size-3.5 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter SharePoint sites (try “eng” or “fin”)…"
          aria-label="Filter demo SharePoint sites"
          className="text-foreground placeholder:text-muted-foreground w-full bg-transparent text-xs focus:outline-none"
        />
        <span className="text-muted-foreground shrink-0 font-mono text-[10px]">
          {filtered.length}/{DEMO_SPO_SITES.length}
        </span>
      </div>

      {/* Site rows */}
      <div className="divide-border divide-y px-3 py-1">
        {filtered.length === 0 ? (
          <div className="text-muted-foreground py-6 text-center text-xs">
            No matching sites
          </div>
        ) : (
          filtered.map((site) => {
            const isStarred = Boolean(starred[site.id]);
            return (
              <div
                key={site.id}
                className="flex items-center justify-between gap-2 py-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Globe className="text-muted-foreground size-3.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-foreground truncate text-xs font-medium">
                      {highlightMatch(site.name, query)}
                    </p>
                    <p className="text-muted-foreground truncate font-mono text-[10px]">
                      {highlightMatch(site.url, query)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStar(site.id)}
                  aria-label={
                    isStarred
                      ? `Unpin ${site.name} from favorites`
                      : `Pin ${site.name} to favorites`
                  }
                  aria-pressed={isStarred}
                  className="hover:bg-muted rounded p-1 transition-colors"
                >
                  <Star
                    className={cn(
                      "size-3.5 transition-colors",
                      isStarred
                        ? "fill-foreground text-foreground"
                        : "text-muted-foreground/45"
                    )}
                  />
                </button>
              </div>
            );
          })
        )}
      </div>

      <div className="border-border bg-muted/25 text-muted-foreground flex items-center justify-between border-t px-3 py-1.5 text-[10px]">
        <span>Type to filter or click stars to pin favorites</span>
        <span className="font-mono">
          {Object.values(starred).filter(Boolean).length} pinned
        </span>
      </div>
    </div>
  );
}
