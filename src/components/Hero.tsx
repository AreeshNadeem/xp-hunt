import { Link } from 'react-router-dom';
import PixelButton from './PixelButton';
import RetroTV from './RetroTV';

const CITIES = ['Lahore', 'Karachi', 'Islamabad', 'Peshawar', 'Quetta'];

function Cloud({ className = '' }: { className?: string }) {
  return <div className={`absolute bg-cloud rounded-full ${className}`} />;
}

export default function Hero() {
  return (
    <section className="relative px-6 pt-8 overflow-hidden">
      <Cloud className="w-24 h-9 top-2 left-12" />
      <Cloud className="w-14 h-7 top-0 left-32" />
      <Cloud className="w-16 h-6 top-6 right-10" />
      <Cloud className="w-10 h-5 top-1 right-24" />

      <div className="relative z-10 flex flex-col md:flex-row items-start gap-8 max-w-5xl mx-auto">
        <div className="flex-1 pt-2">
          <span className="pixel-border inline-flex items-center gap-2 bg-cloud px-4 py-1.5 mb-5 font-body font-extrabold text-xs text-ink">
            <span className="w-2.5 h-2.5 rounded-full bg-leaf border-2 border-ink" />
            Pakistan&apos;s quest finder
          </span>

          <h1 className="font-pixel text-2xl md:text-3xl text-ink leading-loose">
            Life too
            <br />
            <span className="bg-lavender pixel-border px-3 inline-block">boring?</span>
            <br />
            Find your
            <br />
            side quest.
          </h1>

          <p className="mt-5 mb-6 max-w-sm font-body font-bold text-ink/80 leading-relaxed">
            Real adventures near you — food, hikes, culture, hidden gems. Earn XP. Climb the
            board. Go outside.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/explore">
              <PixelButton tone="blossom">Start questing</PixelButton>
            </Link>
            <Link to="/explore">
              <PixelButton tone="cloud">Browse quests</PixelButton>
            </Link>
          </div>
        </div>

        <RetroTV caption="7 quests near you">
          <p className="font-pixel text-[11px] text-cloud leading-loose">
            XP
            <br />
            HUNT
            <span className="blink-cursor" />
          </p>
        </RetroTV>
      </div>

      <div className="relative z-10 mt-8 -mx-6 px-6 py-3 bg-leaf border-t-3 border-ink flex flex-wrap gap-3" style={{ borderTopWidth: 3 }}>
        {CITIES.map((city) => (
          <span
            key={city}
            className="pixel-border bg-cloud px-3 py-1.5 font-body font-extrabold text-xs text-ink"
          >
            {city}
          </span>
        ))}
      </div>
    </section>
  );
}
