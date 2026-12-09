import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The THMCT official horizontal lockup — tohu (tui/waka disc) plus the
 * "TE HOUTAEWA MĀORI CHARITABLE TRUST" wordmark. Rendered as the supplied
 * PNG so the brand's navy and green are preserved.
 *
 * Caller controls the rendered size via `className` (height utility works
 * best — width scales automatically via `w-auto`).
 */
export function Tohu({ className }: { className?: string }) {
  return (
    <Image
      src="/thmct-logo-full.png"
      alt="Te Houtaewa Māori Charitable Trust"
      width={520}
      height={160}
      priority
      className={cn("w-auto h-auto shrink-0", className)}
    />
  );
}

/** Alias for the horizontal lockup — kept for existing imports. */
export function TohuLockup({ className }: { className?: string }) {
  return <Tohu className={className} />;
}
