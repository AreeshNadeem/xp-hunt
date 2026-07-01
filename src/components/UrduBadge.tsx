interface UrduBadgeProps {
  /** The Urdu phrase, e.g. "خوش آمدید" */
  urdu: string;
  /** Plain-English meaning, always shown — never make people guess. */
  english: string;
  className?: string;
}

/**
 * Why this isn't a "pixel Urdu font":
 *
 * Nastaliq is cursive and contextual — each letter's shape depends on its
 * neighbors, and the script relies on diagonal stroke, overlap, and flow to
 * stay legible. Reducing that to a square pixel grid (the way "PRESS START"
 * works for Latin capitals) breaks the joins and makes the word unreadable —
 * there is no widely-used bitmap Nastaliq font for that reason.
 *
 * So the Pakistani-touch treatment here is: render the Urdu in a real,
 * correctly-shaped font (Noto Nastaliq Urdu) for legibility, then put it
 * inside the same chunky-bordered, scanlined "screen" chrome as the rest of
 * the pixel UI, so it still feels like it belongs to this world. The English
 * gloss is always shown alongside it, never hidden behind a tooltip.
 */
export default function UrduBadge({ urdu, english, className = '' }: UrduBadgeProps) {
  return (
    <div
      className={`crt-screen pixel-border inline-flex flex-col items-center gap-1 bg-lavender px-4 py-2 ${className}`}
    >
      <span dir="rtl" lang="ur" className="font-urdu text-lg text-ink leading-none">
        {urdu}
      </span>
      <span className="font-pixel text-[7px] text-ink/70 tracking-wide uppercase">{english}</span>
    </div>
  );
}
