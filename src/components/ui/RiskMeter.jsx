import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { getScoreColor, getScoreLabel } from '../../data/riskLogic';

export function RiskMeter({ score = 0, animated = true }) {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score);

  useEffect(() => {
    if (!animated) {
      setDisplayScore(score);
      return;
    }

    let current = 0;
    const target = score;
    const increment = target / 60; // Animate over ~1 second
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setDisplayScore(target);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [score, animated]);

  const color = getScoreColor(score);
  const label = getScoreLabel(score);
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="relative w-40 h-40">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          {/* Background circle */}
          <circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke="#E8F5EE"
            strokeWidth="8"
          />

          {/* Progress circle */}
          <motion.circle
            cx="60"
            cy="60"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold" style={{ color }}>
            {displayScore}
          </span>
          <span className="text-xs font-semibold text-gray mt-1">/100</span>
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-lg font-semibold font-display" style={{ color }}>
          {label}
        </p>
        <p className="text-sm text-gray mt-2">
          Your Protection Score
        </p>
      </div>
    </div>
  );
}
