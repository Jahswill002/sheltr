import { useNavigate, useLocation } from 'react-router-dom';
import './layout.css';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const showStartOver = location.pathname === '/results' || location.hash === '#risk';

  return (
    <header className="bg-white border-b border-light-green sticky top-0 z-40">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="cursor-pointer group"
        >
          <h1 className="text-2xl font-display font-bold text-brand-green group-hover:opacity-80 transition-opacity">
            Sheltr
          </h1>
          <p className="text-xs text-gray italic">Your business deserves a roof.</p>
        </button>

        {showStartOver && (
          <button
            onClick={() => navigate('/')}
            className="text-sm font-semibold text-brand-green hover:text-mid-green transition-colors"
          >
            Start Over
          </button>
        )}
      </div>
    </header>
  );
}
