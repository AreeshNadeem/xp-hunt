import sindhiTile from '../assets/pixel-art/svg/sindhi-block-tile.svg';
import UrduBadge from './UrduBadge';

export default function Footer() {
  return (
    <footer className="bg-ink text-cloud px-6 py-10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-pixel text-xs leading-relaxed">
            XP<span className="text-blossom"> Hunt</span>
          </p>
          <p className="font-body text-xs text-cloud/60 mt-2 max-w-xs">
            A real-world quest app for Pakistan. Built for a hackathon, made to outgrow one.
          </p>
        </div>

        <UrduBadge urdu="خوش آمدید" english="Welcome" />
      </div>

      <div
        className="flex max-w-5xl mx-auto mt-8 opacity-70 overflow-hidden h-4"
        aria-hidden="true"
        title="Sindhi block-print inspired accent"
      >
        {Array.from({ length: 60 }).map((_, i) => (
          <img
            key={i}
            src={sindhiTile}
            alt=""
            className="h-4 w-4 shrink-0"
            style={{ imageRendering: 'pixelated' }}
          />
        ))}
      </div>

      <p className="text-center font-body text-[11px] text-cloud/40 mt-4">
        © {new Date().getFullYear()} XP Hunt — a fan-made concept project.
      </p>
    </footer>
  );
}
