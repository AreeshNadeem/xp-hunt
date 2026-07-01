import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PixelButton from '../components/PixelButton';
import Footer from '../components/Footer';
import RetroTV from '../components/RetroTV';
import { useAuthStore } from '../store/useAuthStore';

export default function AuthPage() {
  const { signIn, signUp, enterAsGuest } = useAuthStore();
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('Lahore');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const submitAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      if (authMode === 'login') {
        const { error } = await signIn(email, password);
        if (error) {
          setErrorMsg(error);
        } else {
          navigate('/');
        }
      } else {
        const { error } = await signUp(email, password, displayName, city);
        if (error) {
          setErrorMsg(error);
        } else {
          navigate('/');
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestEntry = () => {
    enterAsGuest();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-sky">
      <Navbar />

      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 px-6 py-12 max-w-5xl mx-auto w-full">
        {/* Intro Column */}
        <div className="flex-1 flex flex-col items-start text-left">
          <span className="pixel-border inline-flex items-center gap-2 bg-cloud px-4 py-1.5 mb-5 font-body font-extrabold text-xs text-ink">
            <span className="w-2.5 h-2.5 rounded-full bg-leaf border-2 border-ink" />
            Pakistan&apos;s real-world quest machine
          </span>
          <h1 className="font-pixel text-2xl lg:text-3xl text-ink leading-loose mb-4">
            Join the Hunt
          </h1>
          <p className="font-body font-bold text-ink/80 leading-relaxed max-w-md">
            Create your character profile to accept quests, check in at Margalla Hills or old Anarkali food stalls, submit visual proofs, and gain XP to top the leaderboard.
          </p>

          <div className="mt-6 w-full max-w-xs">
            <RetroTV>
              <div className="text-center font-pixel text-[10px] text-cloud leading-relaxed">
                ENTER
                <br />
                YOUR PORTAL
                <span className="blink-cursor" />
              </div>
            </RetroTV>
          </div>
        </div>

        {/* Auth form card */}
        <div className="w-full max-w-sm pixel-border bg-cloud p-6 flex flex-col gap-4">
          <div className="flex border-b-3 border-ink" style={{ borderBottomWidth: 3 }}>
            <button
              onClick={() => { setAuthMode('login'); setErrorMsg(''); }}
              className={`flex-1 py-3 font-pixel text-[9px] ${
                authMode === 'login' ? 'bg-ink text-cloud' : 'bg-cloud-deep text-ink/75 hover:bg-cloud-deep/50'
              }`}
            >
              SIGN IN
            </button>
            <button
              onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
              className={`flex-1 py-3 font-pixel text-[9px] ${
                authMode === 'signup' ? 'bg-ink text-cloud' : 'bg-cloud-deep text-ink/75 hover:bg-cloud-deep/50'
              }`}
            >
              SIGN UP
            </button>
          </div>

          {errorMsg && (
            <div className="pixel-border bg-blossom text-ink font-body font-bold text-xs p-2.5 text-center">
              ⚠️ {errorMsg}
            </div>
          )}

          <form onSubmit={submitAuth} className="flex flex-col gap-4">
            <label className="font-body font-bold text-xs text-ink">
              Email Address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.pk"
                required
                className="pixel-border w-full mt-1 px-3 py-2 font-body text-xs bg-white text-ink"
              />
            </label>

            <label className="font-body font-bold text-xs text-ink">
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                min={6}
                className="pixel-border w-full mt-1 px-3 py-2 font-body text-xs bg-white text-ink"
              />
            </label>

            {authMode === 'signup' && (
              <>
                <label className="font-body font-bold text-xs text-ink">
                  Character Name
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Ali"
                    required
                    className="pixel-border w-full mt-1 px-3 py-2 font-body text-xs bg-white text-ink"
                  />
                </label>

                <label className="font-body font-bold text-xs text-ink">
                  Origin City
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="pixel-border w-full mt-1.5 px-3 py-2 font-body text-xs bg-white text-ink"
                  >
                    <option value="Lahore">Lahore</option>
                    <option value="Karachi">Karachi</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Peshawar">Peshawar</option>
                    <option value="Quetta">Quetta</option>
                  </select>
                </label>
              </>
            )}

            <PixelButton type="submit" tone="blossom" disabled={loading}>
              {loading ? 'CHARGING PORTAL...' : authMode === 'login' ? 'ENTER GAME' : 'CREATE CHARACTER'}
            </PixelButton>
          </form>

          <div className="flex flex-col items-center border-t-3 border-ink pt-4 mt-2" style={{ borderTopWidth: 3 }}>
            <span className="font-body text-[10px] text-ink/65 mb-2.5">Just browsing?</span>
            <PixelButton type="button" tone="cloud" onClick={handleGuestEntry}>
              CONTINUE AS GUEST 🎮
            </PixelButton>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
