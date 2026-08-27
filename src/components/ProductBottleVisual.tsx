import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Shield } from 'lucide-react';

interface ProductBottleVisualProps {
  type: 'orange' | 'purple';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showBadges?: boolean;
  interactive?: boolean;
}

export const ProductBottleVisual: React.FC<ProductBottleVisualProps> = ({
  type,
  size = 'md',
  showBadges = true,
  interactive = true
}) => {
  const isOrange = type === 'orange';
  const imageSrc = isOrange ? '/orange-sunscreen.jpg' : '/purple-sunscreen.jpg';

  // Sizing container
  const containerClasses = {
    sm: 'w-48 h-64',
    md: 'w-64 h-80',
    lg: 'w-80 h-96',
    hero: 'w-80 sm:w-96 md:w-[420px] h-[400px] sm:h-[480px]'
  }[size];

  return (
    <div
      className={`relative flex items-center justify-center select-none ${containerClasses}`}
    >
      {/* Floating Badges */}
      {showBadges && (
        <>
          <motion.div
            initial={{ opacity: 0, x: isOrange ? -15 : 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className={`absolute -top-1 ${
              isOrange ? '-left-3' : '-right-3'
            } z-20 px-3 py-1 rounded-full text-xs font-semibold shadow-xs backdrop-blur-md border ${
              isOrange
                ? 'bg-white/95 text-orange-700 border-orange-200'
                : 'bg-white/95 text-purple-700 border-purple-200'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className={`w-3.5 h-3.5 ${isOrange ? 'text-orange-500' : 'text-purple-600'}`} />
              <span className="font-bold">{isOrange ? 'Daily Sun Serum' : 'Makeup Base'}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`absolute bottom-4 ${
              isOrange ? '-right-3' : '-left-3'
            } z-20 px-3 py-1 rounded-xl text-xs font-extrabold shadow-sm border ${
              isOrange
                ? 'bg-orange-500 text-white border-orange-300'
                : 'bg-[#111827] text-white border-gray-700'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-orange-400" />
              <span>SPF 50 PA+++</span>
            </div>
          </motion.div>
        </>
      )}

      {/* 100% ORIGINAL UPLOADED PHOTOGRAPHY - NO FILTERS OR GLOWS */}
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src={imageSrc}
          alt={isOrange ? 'VAYRA Lightweight Sun Serum (สูตรสีส้ม)' : 'VAYRA Invisible UV Serum (สูตรสีม่วง)'}
          className="w-full h-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  );
};
