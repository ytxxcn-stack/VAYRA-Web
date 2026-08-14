import React from 'react';
import { ShoppingBag, Sparkles, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../data/productData';

interface StickyBottomBarProps {
  onOpenQuiz: () => void;
}

export const StickyBottomBar: React.FC<StickyBottomBarProps> = ({ onOpenQuiz }) => {
  return (
    <div
      id="sticky-conversion-bar"
      className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 p-2.5 px-4 shadow-lg"
    >
      <div className="flex items-center gap-2">
        {/* Skin Test Button */}
        <button
          id="sticky-mobile-quiz-btn"
          onClick={onOpenQuiz}
          className="flex-1 py-2.5 px-2 rounded-xl text-xs font-bold bg-[#F9FAFB] text-[#111827] border border-gray-200 flex items-center justify-center gap-1 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-orange-500 shrink-0" />
          <span>วิเคราะห์ผิว</span>
        </button>

        {/* TikTok Shop Main Conversion Button */}
        <a
          id="sticky-mobile-tiktok-btn"
          href={BRAND_CONFIG.tiktokUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[2] py-2.5 px-3 rounded-xl text-xs font-extrabold bg-[#111827] text-white shadow-xs flex items-center justify-center gap-1.5"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-orange-400 shrink-0" />
          <span>ซื้อผ่าน TikTok Shop</span>
          <ArrowUpRight className="w-3 h-3 opacity-80 shrink-0" />
        </a>

        {/* Line Support Icon Button */}
        <a
          id="sticky-mobile-line-btn"
          href={BRAND_CONFIG.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-xl bg-[#06C755] text-white flex items-center justify-center shrink-0 shadow-2xs"
          aria-label="LINE Official Support"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
