import { Check, FolderSearch, Globe, Sliders, Star } from "lucide-react";

import type { ProductId } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Clean, product-focused miniature UI schematics for products without screenshots.
 * Theme-aware, crisp at any DPI, with subtle CSS/SVG motion that respects prefers-reduced-motion.
 */
export function ProductPreview({
  productId,
  className,
}: {
  productId: ProductId;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "preview-hover-scope bg-muted/40 border-border relative flex h-72 w-full items-center justify-center overflow-hidden rounded-xl border p-5 select-none sm:h-112",
        className
      )}
      aria-hidden="true"
    >
      {/* Subtle architectural dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 0.75px, transparent 0.75px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 w-full max-w-[296px] sm:scale-150">
        {productId === "helvety-power-platform-configurator" && (
          <PowerPlatformSchematic />
        )}
        {productId === "helvety-spo-explorer" && <SpoExplorerSchematic />}
      </div>
    </div>
  );
}

function PowerPlatformSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="border-border mb-2 flex items-center justify-between border-b pb-2">
        <div className="flex items-center gap-1.5">
          <Sliders className="text-muted-foreground size-3.5" />
          <span className="text-foreground text-[11px] font-medium">
            Power Automate
          </span>
        </div>
        <span className="text-muted-foreground text-[10px]">Power Apps</span>
      </div>
      <div className="space-y-1.5">
        <div className="bg-muted/60 flex items-center justify-between rounded-md px-2.5 py-1.5">
          <span className="text-foreground text-[10px] font-medium">
            Classic Designer
          </span>
          <span className="bg-primary text-primary-foreground flex size-4 items-center justify-center rounded-full">
            <Check className="size-2.5" />
          </span>
        </div>
        <div className="border-border flex items-center justify-between rounded-md border px-2.5 py-1.5">
          <span className="text-muted-foreground text-[10px]">
            v3survey prompt
          </span>
          <span className="text-foreground font-mono text-[9px]">Hide</span>
        </div>
        <div className="bg-muted/40 border-border flex items-center justify-between rounded-md border px-2 py-1 font-mono text-[9px]">
          <span className="text-muted-foreground truncate">
            make.powerautomate.com
          </span>
          <span className="animate-preview-pulse text-swiss-red shrink-0 font-medium">
            ?v3=false
          </span>
        </div>
      </div>
    </div>
  );
}

function SpoExplorerSchematic() {
  return (
    <div className="bg-card border-border rounded-lg border p-3 shadow-sm">
      <div className="bg-muted/50 border-border mb-2 flex items-center gap-1.5 rounded-md border px-2 py-1.5">
        <FolderSearch className="text-muted-foreground size-3" />
        <span className="text-foreground text-[10px]">
          eng
          <span className="bg-foreground animate-preview-caret ml-0.5 inline-block h-2.5 w-px align-middle" />
        </span>
        <span className="text-muted-foreground/70 ml-auto font-mono text-[9px]">
          3 sites
        </span>
      </div>
      <div className="space-y-1.5">
        {[
          { prefix: "Eng", rest: "ineering Hub", starred: true },
          { prefix: "", rest: "Finance & Legal", starred: true },
          { prefix: "", rest: "Operations Portal", starred: false },
        ].map((site) => (
          <div
            key={site.prefix + site.rest}
            className="flex items-center justify-between rounded px-2 py-1 text-[10px]"
          >
            <div className="flex items-center gap-1.5">
              <Globe className="text-muted-foreground size-3" />
              <span className="text-foreground font-medium">
                {site.prefix && (
                  <mark className="bg-swiss-red/15 text-foreground rounded-xs px-0.5">
                    {site.prefix}
                  </mark>
                )}
                {site.rest}
              </span>
            </div>
            <Star
              className={cn(
                "size-3",
                site.starred
                  ? "fill-foreground text-foreground"
                  : "text-muted-foreground/40"
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
