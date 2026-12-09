import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Partner } from "@/lib/site";

/**
 * A partner's logo, or a typographic stand-in where the Trust has not supplied one.
 *
 * Logos arrive in wildly different aspect ratios (square marks, wide wordmarks), so
 * the tile owns the size and the image is laid out with `fill` + `object-contain`.
 * That scales each logo to fit entirely inside its tile without stretching or
 * spilling over, and keeps every tile the same height across the grid.
 * A white ground is used so each brand's own colours read correctly on our cream
 * and green surfaces.
 */
export function PartnerLogo({
  partner,
  className,
}: {
  partner: Partner;
  className?: string;
}) {
  if (!partner.logo) {
    return (
      <span
        className={cn(
          "grid place-items-center overflow-hidden bg-white px-4 text-center",
          className
        )}
      >
        <span className="font-heading text-sm font-bold leading-tight text-kawakawa-deep">
          {partner.name}
        </span>
      </span>
    );
  }

  return (
    <span className={cn("relative block overflow-hidden bg-white", className)}>
      <Image
        src={partner.logo}
        alt={`${partner.name} logo`}
        fill
        sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 45vw"
        className="object-contain p-3"
        // Small, already-optimised brand assets.
        unoptimized
      />
    </span>
  );
}
