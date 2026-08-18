import React from 'react';
import { motion } from 'motion/react';

interface BerlunySpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  label?: string;
  sublabel?: string;
  theme?: 'light' | 'dark';
}

export const BerlunySpinner: React.FC<BerlunySpinnerProps> = ({
  size = 'md',
  label = 'Ma Boutique',
  sublabel = 'Atelier & Créations',
  theme = 'light'
}) => {
  const sizeMap = {
    sm: { container: 'w-10 h-10', ring: 'w-10 h-10', text: 'text-xs', emblem: 'text-xs font-bold', bSize: 'w-7 h-7' },
    md: { container: 'w-16 h-16', ring: 'w-16 h-16', text: 'text-sm', emblem: 'text-base font-bold', bSize: 'w-11 h-11' },
    lg: { container: 'w-24 h-24', ring: 'w-24 h-24', text: 'text-base', emblem: 'text-2xl font-bold', bSize: 'w-16 h-16' },
    xl: { container: 'w-32 h-32', ring: 'w-32 h-32', text: 'text-lg', emblem: 'text-3xl font-bold', bSize: 'w-20 h-20' }
  };

  const currentSize = sizeMap[size];
  const isDark = theme === 'dark';

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`relative ${currentSize.container} flex items-center justify-center`}>
        {/* Outer Wax / Gold Spinning Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
          className={`absolute inset-0 rounded-full border-[2.5px] border-dashed ${
            isDark ? 'border-[#C8A95F]/70 border-t-[#D95F47]' : 'border-[#C8A95F] border-t-[#B83C2A]'
          }`}
        />

        {/* Counter-rotating subtle pulse ring */}
        <motion.div
          animate={{ rotate: -360, scale: [0.96, 1.04, 0.96] }}
          transition={{
            rotate: { repeat: Infinity, duration: 3.5, ease: 'linear' },
            scale: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
          }}
          className={`absolute inset-[-4px] rounded-full border border-dotted ${
            isDark ? 'border-white/20' : 'border-[#3F2A1C]/20'
          }`}
        />

        {/* Center Emblem */}
        <motion.div
          animate={{ scale: [0.94, 1.04, 0.94] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className={`${currentSize.bSize} rounded-full flex items-center justify-center shadow-md font-serif-cormorant font-bold italic z-10 ${
            isDark
              ? 'bg-[#2A1E10] text-[#E8D8B8] border border-[#C8A95F]/60'
              : 'bg-[#3F2A1C] text-[#E8D8B8] border border-[#C8A95F]'
          }`}
        >
          <span className={currentSize.emblem}>MB</span>
        </motion.div>
      </div>

      {label && (
        <div className="text-center">
          <div
            className={`font-serif-cormorant font-medium tracking-wide ${currentSize.text} ${
              isDark ? 'text-[#E8D8B8]' : 'text-[#3F2A1C]'
            }`}
          >
            {label}
          </div>
          {sublabel && (
            <div
              className={`font-condensed text-[10px] tracking-[2.5px] uppercase mt-0.5 ${
                isDark ? 'text-white/50' : 'text-[#9A8570]'
              }`}
            >
              {sublabel}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const BerlunyPageLoader: React.FC<{ label?: string }> = ({
  label = "Chargement de la collection..."
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#2A1E10]/40 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -8 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="p-8 sm:p-9 rounded-2xl bg-[#FEFAF4] border-2 border-[#DDD4C2] shadow-[0_20px_50px_rgba(42,30,16,0.25)] max-w-xs w-full flex flex-col items-center relative overflow-hidden"
      >
        {/* Top Wax decorative border */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#B83C2A] via-[#C8A95F] to-[#2A5C3A]" />

        <BerlunySpinner size="lg" label="Ma Boutique" sublabel={label} theme="light" />

        {/* Subtle animated luxury progress indicator */}
        <div className="w-28 h-1 bg-[#DDD4C2]/60 rounded-full mt-4 overflow-hidden relative">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
            className="w-1/2 h-full bg-[#B83C2A] rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
};
