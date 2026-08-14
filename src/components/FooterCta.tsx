import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  MessageCircle, 
  Mail, 
  ChevronDown, 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  ArrowUpRight,
  Heart
} from 'lucide-react';
import { BRAND_CONFIG, FAQ_DATA } from '../data/productData';

export const FooterCta: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <footer className="bg-[#111827] text-white relative overflow-hidden">
      {/* FAQ SECTION */}
      <div id="faq-section" className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-800">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 mb-2 inline-block">
            คำถามที่พบบ่อย (FAQ)
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            ข้อสงสัยเกี่ยวกับผลิตภัณฑ์ VAYRA
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            คำตอบจากทีมผู้เชี่ยวชาญเพื่อช่วยให้คุณดูแลผิวได้อย่างมั่นใจ
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-gray-900/80 rounded-2xl border border-gray-800 overflow-hidden transition-colors hover:border-gray-700"
              >
                <button
                  id={`faq-accordion-toggle-${idx}`}
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-bold text-sm sm:text-base text-gray-100">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 bg-orange-950 text-orange-400' : 'text-gray-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-gray-800/80 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* BIG CONVERSION BANNER */}
      <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-orange-400 font-mono">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span>พร้อมเปลี่ยนประสบการณ์การทากันแดดของคุณแล้วหรือยัง?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
            เริ่มต้นดูแลผิวด้วย{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-purple-400">
              VAYRA Thailand
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
            สั่งซื้อสินค้าของแท้ 100% พร้อมรับโปรโมชั่นพิเศษ คูปองส่วนลด และบริการจัดส่งฟรีทั่วประเทศ
          </p>

          {/* Official Conversion Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              id="footer-tiktok-shop-btn"
              href={BRAND_CONFIG.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-base shadow-sm transition-all flex items-center justify-center gap-3"
            >
              <ShoppingBag className="w-5 h-5 text-white" />
              <span>สั่งซื้อทาง TikTok Shop (Official)</span>
              <ArrowUpRight className="w-4 h-4 opacity-80" />
            </a>

            <a
              id="footer-line-official-btn"
              href={BRAND_CONFIG.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-base shadow-sm transition-all flex items-center justify-center gap-2.5"
            >
              <MessageCircle className="w-5 h-5" />
              <span>แอด LINE Official ปรึกษาผิว</span>
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-8 flex flex-wrap justify-center items-center gap-6 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>รับประกันสินค้าของแท้ 100%</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-orange-400" />
              <span>จัดส่งด่วนทั่วไทย</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              <span>อ่อนโยนต่อทุกสภาพผิว</span>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM BAR */}
      <div className="border-t border-gray-800/80 py-8 px-4 sm:px-6 lg:px-8 text-center sm:text-left text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-orange-500 text-white flex items-center justify-center font-bold text-xs">
              V
            </div>
            <span className="font-semibold text-gray-400">VAYRA THAILAND OFFICIAL</span>
            <span>• สงวนลิขสิทธิ์ทุกประการ {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${BRAND_CONFIG.email}`}
              className="hover:text-orange-400 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{BRAND_CONFIG.email}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
