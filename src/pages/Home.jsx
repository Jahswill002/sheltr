import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfiler } from '../hooks/useProfiler';
import { loadProfile } from '../utils/storage';
import { Welcome } from '../components/steps/Welcome';

export function Home() {
  const navigate = useNavigate();
  const { state, loadProfile: loadProfileContext } = useProfiler();

  useEffect(() => {
    // Check if there's a saved profile
    const saved = loadProfile();
    if (saved && state.matchedInsurances.length === 0) {
      loadProfileContext(saved);
      navigate('/results');
    }
  }, []);

  return <Welcome />;
}
