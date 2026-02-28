import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';

export function InsuranceCard({ insurance }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="mb-4">
      <div className="cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{insurance.icon}</span>
              <div>
                <h3 className="text-lg font-semibold font-display">
                  {insurance.name}
                </h3>
                <p className="text-sm text-gray">{insurance.plain_name}</p>
              </div>
            </div>
            <p className="text-base mt-3 text-dark/90">{insurance.one_liner}</p>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="ml-2"
          >
            <ChevronDown className="w-5 h-5 text-brand-green" />
          </motion.div>
        </div>

        {expanded && (
          <div className="mt-4 space-y-4 border-t border-light-green pt-4">
            <div>
              <h4 className="font-semibold text-dark mb-2">What it covers:</h4>
              <ul className="space-y-1">
                {insurance.covers.map((item, idx) => (
                  <li key={idx} className="text-sm text-dark/80 flex items-start">
                    <span className="mr-2">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-dark mb-2">What it doesn't cover:</h4>
              <ul className="space-y-1">
                {insurance.does_not_cover.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray flex items-start">
                    <span className="mr-2">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {insurance.legal_note && (
              <div className="bg-amber/5 border border-amber/20 rounded-card p-3">
                <p className="text-sm text-amber">
                  <strong>Legal Note:</strong> {insurance.legal_note}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between">
              <Badge label={insurance.cost_guide} variant="amber" />
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

import { motion } from 'framer-motion';
