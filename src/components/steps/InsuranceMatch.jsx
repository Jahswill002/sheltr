import { useProfiler } from '../../hooks/useProfiler';
import { insuranceTypes } from '../../data/insuranceTypes';
import { InsuranceCard } from '../ui/InsuranceCard';

export function InsuranceMatch() {
  const { state } = useProfiler();
  const { matchedInsurances } = state;

  const matchedInsuranceData = matchedInsurances
    .map(id => insuranceTypes.find(type => type.id === id))
    .filter(Boolean);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-dark mb-2">
          What cover you actually need
        </h3>
        <p className="text-base text-gray">
          Based on your risks, here are the insurance types that will protect you:
        </p>
      </div>

      <div className="space-y-4">
        {matchedInsuranceData.map((insurance) => (
          <InsuranceCard key={insurance.id} insurance={insurance} />
        ))}
      </div>

      <div className="mt-8 p-4 bg-light-green rounded-card">
        <p className="text-sm text-dark/80">
          <strong>💡 Tip:</strong> You don't need to buy all of these at once. Start with the HIGH RISK items from your risk summary.
        </p>
      </div>

      <div className="text-center mt-8">
        <p className="text-sm text-gray">
          ↓ Scroll down to see recommended providers
        </p>
      </div>
    </div>
  );
}
