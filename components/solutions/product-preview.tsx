import { Check, Sliders } from "lucide-react";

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
