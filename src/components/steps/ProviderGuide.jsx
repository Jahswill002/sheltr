import { useProfiler } from '../../hooks/useProfiler';
import { providers } from '../../data/providers';
import { ProviderCard } from '../ui/ProviderCard';

export function ProviderGuide() {
  const { state } = useProfiler();
  const { matchedInsurances } = state;

  // Get providers that offer matched insurance types
  const relevantProviders = providers.filter(provider =>
    provider.types.some(type => matchedInsurances.includes(type))
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-dark mb-2">
          Where to get it
        </h3>
        <p className="text-base text-gray">
          Trusted Nigerian insurers that can cover your needs:
        </p>
      </div>

      <div className="space-y-4">
        {relevantProviders.map((provider) => (
          <ProviderCard key={provider.id} provider={provider} />
        ))}
      </div>

      <div className="mt-8 p-4 bg-light-green rounded-card">
        <p className="text-sm text-dark/80">
          <strong>Next Step:</strong> Call or visit any of these providers to get a quote. They'll ask about your business and give you a price. You can compare and choose what works for you.
        </p>
      </div>

      <div className="text-center mt-8">
        <p className="text-sm text-gray">
          ↓ Scroll down to save your results
        </p>
      </div>
    </div>
  );
}
