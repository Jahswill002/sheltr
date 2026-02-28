import { motion } from 'framer-motion';

export function Card({
  children,
  className = '',
  onClick,
  interactive = false,
  ...props
}) {
  const baseStyles = 'bg-white rounded-card shadow-sm p-6';
  const interactiveStyles = interactive ? 'cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`${baseStyles} ${interactiveStyles} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}
