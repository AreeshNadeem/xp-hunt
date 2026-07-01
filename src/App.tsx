import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Explore from './pages/Explore';
import Submit from './pages/Submit';
import LeaderboardPage from './pages/LeaderboardPage';
import Recommender from './pages/Recommender';
import Admin from './pages/Admin';
import AuthPage from './pages/AuthPage';
import { useAuthStore } from './store/useAuthStore';

export default function App() {
  const init = useAuthStore((state) => state.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/submit" element={<Submit />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/recommender" element={<Recommender />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/auth" element={<AuthPage />} />
    </Routes>
  );
}
