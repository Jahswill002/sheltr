import { motion } from 'framer-motion';
import { useProfiler } from '../../hooks/useProfiler';
import { calculateRisks } from '../../data/riskLogic';
import { RiskMeter } from '../ui/RiskMeter';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function RiskSummary() {
  const { state, setResults } = useProfiler();
  const { answers } = state;

  const riskData = calculateRisks(answers);
  const { risks, score } = riskData;

  // Calculate matched insurances
  const riskToInsuranceMap = {
    fire_damage: 'fire_and_special_perils',
    theft: 'burglary_theft',
    employer_liability: 'employers_liability',
    public_liability: 'public_liability',
    equipment_breakdown: 'equipment_breakdown',
    business_interruption: 'business_interruption'
  };

  const matchedInsurances = risks
    .map(risk => riskToInsuranceMap[risk.id])
    .filter(Boolean);

  // Store results in context
  if (matchedInsurances.length > 0 && state.matchedInsurances.length === 0) {
    setResults({
      risks,
      score,
      matchedInsurances
    });
  }

  const severityBadges = {
    high: { label: 'HIGH RISK', variant: 'high' },
    medium: { label: 'MEDIUM RISK', variant: 'medium' },
    low: { label: 'LOW RISK', variant: 'low' }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto px-4 py-12"
    >
      {/* Greeting */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-2">
          Here's what we found
        </h2>
        <p className="text-base text-gray">
          Your personalized risk profile
        </p>
      </div>

      {/* Risk Score */}
      <div className="mb-12">
        <RiskMeter score={score} animated={true} />
      </div>

      {/* Risk Cards */}
      <div className="mb-12">
        <h3 className="text-xl sm:text-2xl font-display font-bold text-dark mb-6">
          Your top risks
        </h3>

        <div className="space-y-4">
          {risks.map((risk, idx) => (
            <motion.div
              key={risk.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card>
                <div className="flex items-start gap-4 mb-3">
                  <span className="text-3xl">{risk.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-semibold font-display text-dark">
                        {risk.name}
                      </h4>
                      <Badge
                        label={severityBadges[risk.severity].label}
                        variant={severityBadges[risk.severity].variant}
                      />
                    </div>
                  </div>
                </div>
                <p className="text-sm text-dark/80 leading-relaxed">
                  {risk.explanation}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="text-center mt-8">
        <p className="text-sm text-gray">
          ↓ Scroll down to see what insurance you need
        </p>
      </div>
    </motion.div>
  );
}
