import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ProfilerProvider } from './context/ProfilerContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Profiler } from './components/steps/Profiler';
import { Results } from './pages/Results';

function App() {
  return (
    <Router>
      <ProfilerProvider>
        <div className="flex flex-col min-h-screen bg-cream">
          <Header />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profiler" element={<Profiler />} />
              <Route path="/results" element={<Results />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </ProfilerProvider>
    </Router>
  );
}

export default App;
