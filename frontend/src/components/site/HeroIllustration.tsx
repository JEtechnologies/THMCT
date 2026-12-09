import Image from "next/image";
import { cn } from "@/lib/cn";

/** Static illustrated panel — no animations, no tilt, no decorative koru. */
export function TiltedIllustration({
  src,
  alt,
  aspect = "aspect-[5/4]",
  bg = "bg-kawakawa-soft",
  padding = "p-6",
  priority = false,
}: {
  src: string;
  alt: string;
  aspect?: string;
  bg?: string;
  padding?: string;
  withDecor?: boolean;
  withFloat?: boolean;
  priority?: boolean;
  maxTilt?: number;
}) {
  return (
    <div
      className={cn(
        "relative w-full rounded-2xl overflow-hidden shadow-[0_10px_30px_-14px_rgba(15,40,71,0.2)]",
        aspect,
        bg,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 40vw, 90vw"
        className={cn("object-contain", padding)}
      />
    </div>
  );
}

/** Backward-compat alias — the home hero still imports this name. */
export function HeroIllustration() {
  return (
    <TiltedIllustration
      src="/illustrations/hero-whare.jpg"
      alt="Te Houtaewa — a stylised whare set in Aotearoa whenua, with kōwhai, fantail and koru"
      priority
    />
  );
}
