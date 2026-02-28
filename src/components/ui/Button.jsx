import { motion } from 'framer-motion';
import '../layout/layout.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  className = '',
  ...props
}) {
  const baseStyles = 'font-body font-semibold rounded-card transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-amber text-white hover:bg-amber/90 active:scale-95',
    secondary: 'bg-mid-green text-white hover:bg-brand-green active:scale-95',
    outline: 'border-2 border-brand-green text-brand-green hover:bg-light-green active:scale-95',
    ghost: 'text-brand-green hover:text-mid-green active:scale-95',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg w-full',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
}
