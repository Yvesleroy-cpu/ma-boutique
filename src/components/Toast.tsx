import React from 'react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useCart();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          id="globalToast"
          initial={{ opacity: 0, y: 50, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 30, x: '-50%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="fixed bottom-8 left-1/2 z-50 bg-[#FEFAF4] border-l-4 border-[#2A5C3A] text-[#2A1E10] px-6 py-3.5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex items-center gap-3 border border-[#E1D6C6] font-sans-dm text-sm font-medium pointer-events-none"
        >
          <div className="w-5 h-5 rounded-full bg-[#2A5C3A] text-white flex items-center justify-center text-xs shrink-0">
            <Check className="w-3.5 h-3.5" />
          </div>
          <span className="font-serif-cormorant text-base text-[#3F2A1C]">
            {toastMessage}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
