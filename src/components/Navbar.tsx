import { Link, NavLink, useNavigate } from 'react-router-dom';
import PixelButton from './PixelButton';
import { useAuthStore } from '../store/useAuthStore';

export default function Navbar() {
  const { user, isGuest, signOut } = useAuthStore();
  const navigate = useNavigate();

  const handleAuthAction = () => {
    if (user || isGuest) {
      signOut();
      navigate('/');
    } else {
      navigate('/auth');
    }
  };

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-sky border-b-3 border-ink">
      <Link to="/" className="font-pixel text-sm text-ink leading-relaxed flex items-center gap-1">
        XP<span className="text-blossom-deep"> Hunt</span>
      </Link>

      <div className="flex items-center gap-6 font-body font-extrabold text-sm text-ink">
        <NavLink
          to="/explore"
          className={({ isActive }) => (isActive ? 'underline' : 'hover:underline')}
        >
          Explore
        </NavLink>
        <NavLink
          to="/recommender"
          className={({ isActive }) => (isActive ? 'underline' : 'hover:underline')}
        >
          Recommender
        </NavLink>
        <NavLink
          to="/leaderboard"
          className={({ isActive }) => (isActive ? 'underline' : 'hover:underline')}
        >
          Leaderboard
        </NavLink>
        {(user || isGuest) && (
          <NavLink
            to="/submit"
            className={({ isActive }) => (isActive ? 'underline' : 'hover:underline')}
          >
            Submit Quest
          </NavLink>
        )}
        {user?.is_admin && (
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? 'underline' : 'hover:underline') + ' text-marigold-deep font-extrabold'}
          >
            Admin Panel
          </NavLink>
        )}
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <div className="hidden sm:flex flex-col items-end text-xs mr-2">
            <span className="font-pixel text-[8px] text-ink leading-none">{user.display_name.toUpperCase()}</span>
            <span className="font-body text-[10px] text-ink/60 font-bold mt-1">XP: {user.total_xp}</span>
          </div>
        ) : isGuest ? (
          <span className="hidden sm:inline font-pixel text-[8px] text-ink/65 mr-2">GUEST MODE</span>
        ) : null}

        <PixelButton 
          tone={user || isGuest ? 'cloud' : 'blossom'} 
          onClick={handleAuthAction}
        >
          {user || isGuest ? 'Sign Out' : 'Sign In'}
        </PixelButton>
      </div>
    </nav>
  );
}
