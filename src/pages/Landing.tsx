import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import StatsBand from '../components/StatsBand';
import QuestGrid from '../components/QuestGrid';
import Leaderboard from '../components/Leaderboard';
import TruckArtDivider from '../components/TruckArtDivider';
import PixelButton from '../components/PixelButton';
import Footer from '../components/Footer';
import { LEADERBOARD } from '../data/leaderboard';

export default function Landing() {
  return (
    <div>
      <Navbar />
      <Hero />
      <StatsBand />
      <TruckArtDivider />

      <section className="bg-cloud px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="pixel-border inline-flex bg-marigold/30 px-2 py-0.5 font-pixel text-[8px] text-ink uppercase mb-1">
                🔥 Hot Picks
              </span>
              <h2 className="font-pixel text-sm text-ink flex items-center gap-1.5">Top Recommended Quests</h2>
            </div>
            <Link to="/explore" className="font-body font-extrabold text-sm text-blossom-deep underline">
              See all
            </Link>
          </div>
          <QuestGrid />
        </div>
      </section>

      <TruckArtDivider />

      <section className="bg-lavender/40 px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-pixel text-sm text-ink mb-5 text-center">Top Questers This Week</h2>
          <Leaderboard entries={LEADERBOARD.slice(0, 3)} />
          <div className="text-center mt-6">
            <Link to="/leaderboard">
              <PixelButton tone="cloud">Full Leaderboard</PixelButton>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
