interface PageHeroBackgroundProps {
  src: string;
  /** Soften busy photos (signage, low-res images) so the heading stays clear. */
  blur?: boolean;
  /** Tailwind object-position class, e.g. "object-right". */
  position?: string;
}

/** Photo + navy gradient overlay behind an inner-page hero, matching the
 *  Services page. Place inside a `relative overflow-hidden` section and give
 *  the hero content `relative z-10`. */
export default function PageHeroBackground({
  src,
  blur = false,
  position = "object-center",
}: PageHeroBackgroundProps) {
  return (
    <>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        // Scale up when blurred so the soft edges (and any photo border) stay off-screen.
        className={`absolute inset-0 h-full w-full object-cover ${position} ${blur ? "scale-110 blur-[3px]" : ""}`}
        draggable={false}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F2238]/90 via-[#1A3A5C]/75 to-[#2B7CC1]/55" />
      <div className="absolute inset-0 bg-[#0F2238]/20" />
    </>
  );
}
