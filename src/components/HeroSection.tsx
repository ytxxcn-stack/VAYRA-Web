import React from 'react';
import { motion } from 'motion/react';
import { Shield, Droplets, Sun, Layers } from 'lucide-react';

interface HeroSectionProps {
  onOpenQuiz?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section id="hero-section" className="relative pt-24 sm:pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden bg-gradient-to-b from-white via-[#F9FAFB] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Eyebrow */}
        <div className="text-center pt-2 pb-2">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-3 inline-block"
          >
            ออกแบบเพื่อคนไทยโดยเฉพาะ • SPF 50 PA+++
          </motion.span>
        </div>

        {/* Main Display Headline with Serif Italic Accent */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#111827] tracking-tight leading-tight"
          >
            ค้นหาคำตอบของครีมกันแดดที่{' '}
            <span className="italic text-purple-600 font-serif">
              สมบูรณ์แบบ
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg md:text-xl text-gray-500 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            เราไม่ได้แค่ปกป้อง แต่เราดูแลผิวจากภายในด้วยเทคโนโลยีและพืชพรรณธรรมชาติ ตอบโจทย์ผิวเผชิญแดดและผิวแต่งหน้าในสภาพอากาศร้อนชื้น
          </motion.p>
        </div>

        {/* 4 Trust Feature Strip */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#111827]">SPF 50 PA+++</div>
              <div className="text-[11px] text-gray-500">ปกป้อง UVA/UVB สูงสุด</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#111827]">Zero White Cast</div>
              <div className="text-[11px] text-gray-500">ไม่วอก ไม่ลอย ไม่เทา</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#111827]">5-FREE Safety</div>
              <div className="text-[11px] text-gray-500">ไร้น้ำหอม ไร้แอลกอฮอล์</div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#111827]">Non-Comedogenic</div>
              <div className="text-[11px] text-gray-500">ไม่อุดตัน ไม่ทำให้เกิดสิว</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
