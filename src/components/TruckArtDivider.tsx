import truckArtStrip from '../assets/pixel-art/svg/truck-art-strip.svg';

/**
 * A subtle truck-art touch, used between page sections instead of a plain
 * hairline. Deliberately small and repeated rather than a full mural — see
 * the README "How much truck art is too much" note.
 *
 * Rendered as a row of repeated <img> tags rather than a CSS tiled
 * background — simpler to reason about and renders identically everywhere.
 */
export default function TruckArtDivider({ className = '' }: { className?: string }) {
  return (
    <div role="presentation" className={`flex w-full overflow-hidden h-5 bg-cloud ${className}`}>
      {Array.from({ length: 40 }).map((_, i) => (
        <img
          key={i}
          src={truckArtStrip}
          alt=""
          className="pixel-art h-5 w-10 shrink-0"
          style={{ imageRendering: 'pixelated' }}
        />
      ))}
    </div>
  );
}
