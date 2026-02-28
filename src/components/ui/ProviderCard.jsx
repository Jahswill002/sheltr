import { ExternalLink } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';
import { getStarRating } from '../../data/providers';

export function ProviderCard({ provider }) {
  return (
    <Card className="mb-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          {/* Logo placeholder */}
          <div className="w-14 h-14 rounded-lg bg-brand-green text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
            {provider.logo}
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-semibold font-display mb-1">
              {provider.name}
            </h3>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-amber">
                {getStarRating(provider.claim_ease)}
              </span>
              <span className="text-xs text-gray">({provider.claim_ease}/5)</span>
            </div>
            {provider.sme_friendly && (
              <Badge label="SME Friendly" variant="default" />
            )}
          </div>
        </div>
      </div>

      <p className="text-sm text-dark/80 mb-4">{provider.description}</p>

      <div className="bg-light-green rounded-card p-3 mb-4">
        <h4 className="font-semibold text-dark text-sm mb-1">How to buy:</h4>
        <p className="text-sm text-dark/90">{provider.how_to_buy}</p>
      </div>

      <div className="space-y-2">
        <a
          href={`tel:${provider.phone}`}
          className="flex items-center gap-2 text-sm text-brand-green hover:text-mid-green transition-colors"
        >
          <span>📞</span>
          {provider.phone}
        </a>

        <a
          href={provider.website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-brand-green hover:text-mid-green transition-colors"
        >
          <span>🌐</span>
          Visit website
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </Card>
  );
}
