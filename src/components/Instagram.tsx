import { site } from "@/lib/site";
import { Icon } from "./Icon";

/** "Follow" and "Send a DM" buttons for the studio's Instagram. */
export function InstagramButtons({
  className = "",
}: {
  className?: string;
}) {
  const base =
    "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors";
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={site.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-paper text-canvas hover:bg-white`}
      >
        <Icon name="instagram" className="h-4 w-4" />
        Follow {site.instagramHandle}
        <span className="sr-only"> on Instagram (opens in a new tab)</span>
      </a>
      <a
        href={site.instagramDm}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border border-line text-paper hover:border-paper/60 hover:bg-paper/[0.06]`}
      >
        <Icon name="mail" className="h-4 w-4" />
        Send us a DM
        <span className="sr-only"> on Instagram (opens in a new tab)</span>
      </a>
    </div>
  );
}
