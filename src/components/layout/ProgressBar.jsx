import { motion } from 'framer-motion';

export function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100;

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-brand-green/10 z-50">
      <motion.div
        initial={{ width: '0%' }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="h-full bg-amber"
      />
    </div>
  );
}
