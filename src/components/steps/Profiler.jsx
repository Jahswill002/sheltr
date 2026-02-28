import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProfiler } from '../../hooks/useProfiler';
import { ProgressBar } from '../layout/ProgressBar';
import { Button } from '../ui/Button';
import { getTotalQuestions, getQuestion } from '../../data/questions';

export function Profiler() {
  const navigate = useNavigate();
  const { state, setAnswer, setStep } = useProfiler();
  const { currentStep, answers } = state;

  const question = getQuestion(currentStep);
  const totalQuestions = getTotalQuestions();

  if (!question) {
    navigate('/results');
    return null;
  }

  const handleSelectOption = (value) => {
    setAnswer(question.id, value);

    if (currentStep < totalQuestions - 1) {
      setStep(currentStep + 1);
    } else {
      navigate('/results');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setStep(currentStep - 1);
    }
  };

  const cardVariants = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 }
  };

  const containerVariants = {
    animate: { transition: { staggerChildren: 0.05 } }
  };

  return (
    <div className="min-h-screen bg-cream pb-8">
      <ProgressBar current={currentStep} total={totalQuestions} />

      <div className="max-w-2xl mx-auto px-4 pt-12">
        {/* Step indicator */}
        <div className="text-center mb-12">
          <span className="text-sm font-label text-gray">
            Question {currentStep + 1} of {totalQuestions}
          </span>
          <div className="w-full bg-light-green rounded-full h-1 mt-3 overflow-hidden">
            <div
              className="h-full bg-amber transition-all duration-300"
              style={{ width: `${((currentStep + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <motion.div
          key={currentStep}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-8">
            {question.question}
          </h2>

          {/* Answer options */}
          <motion.div
            className="space-y-3"
            variants={containerVariants}
            initial="initial"
            animate="animate"
          >
            {question.options.map((option) => (
              <motion.button
                key={option.value}
                variants={cardVariants}
                onClick={() => handleSelectOption(option.value)}
                className="w-full p-4 px-6 text-left bg-white border-2 border-transparent rounded-card hover:border-amber hover:shadow-md transition-all duration-200 active:scale-98 flex items-center gap-4"
              >
                {option.icon && (
                  <span className="text-2xl flex-shrink-0">{option.icon}</span>
                )}
                <span className="font-body text-base font-medium text-dark">
                  {option.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Navigation */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            size="md"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="flex-1"
          >
            ← Previous
          </Button>
        </div>
      </div>
    </div>
  );
}
