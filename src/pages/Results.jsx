import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfiler } from '../hooks/useProfiler';
import { RiskSummary } from '../components/steps/RiskSummary';
import { InsuranceMatch } from '../components/steps/InsuranceMatch';
import { ProviderGuide } from '../components/steps/ProviderGuide';
import { SaveProfile } from '../components/steps/SaveProfile';

export function Results() {
  const navigate = useNavigate();
  const { state } = useProfiler();

  useEffect(() => {
    // If no answers yet, redirect to profiler
    if (!state.answers.business_type) {
      navigate('/');
    }
  }, [state.answers.business_type, navigate]);

  if (!state.answers.business_type) {
    return null;
  }

  return (
    <div className="min-h-screen bg-cream">
      <section id="risk" className="py-8">
        <RiskSummary />
      </section>

      <section id="match" className="py-8 border-t border-light-green">
        <InsuranceMatch />
      </section>

      <section id="providers" className="py-8 border-t border-light-green">
        <ProviderGuide />
      </section>

      <section id="save" className="py-8 border-t border-light-green">
        <SaveProfile />
      </section>
    </div>
  );
}
