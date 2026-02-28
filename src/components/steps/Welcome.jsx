import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

export function Welcome() {
  const navigate = useNavigate();

  const pageVariants = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-brand-green relative overflow-hidden"
    >
      {/* Decorative circle */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-mid-green/20 rounded-full -mr-40 -mt-40" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12 sm:py-20">
        {/* Hero section */}
        <div className="text-center pt-12 sm:pt-16">
          <div className="inline-block mb-6">
            <span className="text-xs font-label uppercase tracking-wider text-amber">
              Free · No sign-up · 3 minutes
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
            Your business deserves a roof.
          </h1>

          <p className="text-base sm:text-lg text-light-green max-w-2xl mx-auto mb-8 leading-relaxed">
            Find out if your business is protected — and what you can do about it. We'll walk you through it in plain English.
          </p>

          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/profiler')}
            className="mb-6"
          >
            Check My Business →
          </Button>

          <p className="text-sm text-light-green/80">
            Join thousands of Nigerian SME owners who finally understand their risks.
          </p>
        </div>

        {/* How it works section */}
        <div className="mt-20 sm:mt-24">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white text-center mb-12">
            How it works
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            {[
              {
                icon: "🔍",
                title: "Answer",
                description: "5 quick questions about your business",
              },
              {
                icon: "📊",
                title: "Understand",
                description: "Get your personal risk summary — in plain language",
              },
              {
                icon: "🤝",
                title: "Act",
                description: "See which insurance fits you and where to get it",
              },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-card p-6 text-center"
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-light-green/80">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
