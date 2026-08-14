import React from 'react';
import { motion } from 'motion/react';
import { Lightbulb, Sun } from 'lucide-react';
import { HOW_TO_USE_STEPS } from '../data/productData';

export const UsageGuide: React.FC = () => {
  return (
    <section id="usage-section" className="py-20 md:py-28 bg-[#F9FAFB] relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-2 inline-block">
            วิธีใช้เพื่อประสิทธิภาพสูงสุด
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            3 ขั้นตอนง่ายๆ ปกป้องผิวเต็มพิกัด
          </h2>
          <p className="mt-3 text-base text-gray-500">
            เซรั่มเนื้อบางเบา ซึมไว ไม่รบกวนขั้นตอนการบำรุงและแต่งหน้าของคุณ
          </p>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HOW_TO_USE_STEPS.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="rounded-3xl p-8 bg-white border border-gray-200 shadow-2xs relative flex flex-col justify-between hover:shadow-xs transition-all group"
            >
              {/* Step Number Display */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl sm:text-5xl font-black text-gray-200 font-mono group-hover:text-orange-500 transition-colors">
                    {step.step}
                  </span>
                  <span className="px-2.5 py-1 rounded text-xs font-bold bg-gray-100 text-gray-800">
                    {step.subtitle}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#111827] mb-3">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Pro Tip Box */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-start gap-2 bg-[#F9FAFB] rounded-xl p-3">
                <Lightbulb className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600 font-medium">
                  <strong className="text-[#111827]">เคล็ดลับ: </strong> {step.tip}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Daily Sun Protection Tip Banner */}
        <div className="mt-12 bg-[#111827] rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 border border-gray-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Sun className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold">
                รู้หรือไม่? แม้อยู่ในร่ม ผิวก็ยังเผชิญแสง UV และ Blue Light
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                การทาเซรั่มกันแดด VAYRA ทุกเช้า จะช่วยชะลอการเกิดริ้วรอยและความหมองคล้ำได้ถึง 80%
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <div className="px-4 py-2 rounded-xl bg-white text-[#111827] font-bold text-xs shadow-2xs">
              ปกป้องต่อเนื่อง 12 ชม.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
