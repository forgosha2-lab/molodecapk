import { motion, AnimatePresence } from 'framer-motion';
import '../styles/MoneyAnimation.css';

interface MoneyAnimationProps {
  amount: number;
  show: boolean;
  onComplete?: () => void;
}

export function MoneyAnimation({ amount, show, onComplete }: MoneyAnimationProps) {
  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          className="money-animation-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="money-bill"
            initial={{ scale: 0, rotate: -15, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 15,
              duration: 0.6
            }}
          >
            <div className="money-bill-inner">
              <div className="money-watermark">💵</div>
              <div className="money-border" />
              <div className="money-amount">
                {amount > 0 ? '+' : ''}{amount}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
