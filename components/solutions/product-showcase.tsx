"use client";

import { Check, Eye, EyeOff, Lock, LockOpen, Sliders } from "lucide-react";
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
          role="group"
          aria-label="Power Platform tab"
          className="bg-background border-border flex rounded-md border p-0.5 text-[11px]"
        >
          <button
            type="button"
            aria-pressed={tab === "automate"}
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
            aria-pressed={tab === "apps"}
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
