import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Droplets, 
  Sparkles, 
  HeartHandshake, 
  Sun, 
  Flower2, 
  SunDim, 
  Leaf, 
  Award,
  Check
} from 'lucide-react';
import { ORANGE_PRODUCT, PURPLE_PRODUCT } from '../data/productData';

export const IngredientsScience: React.FC = () => {
  const [activeFormula, setActiveFormula] = useState<'both' | 'purple' | 'orange'>('both');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return ShieldCheck;
      case 'Droplets': return Droplets;
      case 'Sparkles': return Sparkles;
      case 'HeartHandshake': return HeartHandshake;
      case 'Sun': return Sun;
      case 'Flower2': return Flower2;
      case 'SunDim': return SunDim;
      case 'Leaf': return Leaf;
      default: return Sparkles;
    }
  };

  return (
    <section id="science-section" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-2 inline-block">
            วิทยาศาสตร์และสารสกัดจากธรรมชาติ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            ผสานพลังสารสกัดพฤกษศาสตร์ & สารบำรุงระดับคลินิก
          </h2>
          <p className="mt-3 text-base text-gray-500">
            คัดสรรสารสกัดบริสุทธิ์เพื่อตอบโจทย์การฟื้นฟูผิว ปลอบประโลม และเสริมเกราะป้องกันผิวในทุกหยด
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-10">
          <div className="bg-[#F9FAFB] p-1 rounded-2xl flex items-center gap-1 border border-gray-200">
            <button
              id="filter-ingredients-both"
              onClick={() => setActiveFormula('both')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeFormula === 'both'
                  ? 'bg-white text-[#111827] shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              สารสกัดทั้งหมด (All Actives)
            </button>
            <button
              id="filter-ingredients-purple"
              onClick={() => setActiveFormula('purple')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeFormula === 'purple'
                  ? 'bg-purple-600 text-white shadow-2xs'
                  : 'text-gray-500 hover:text-purple-800'
              }`}
            >
              สูตรสีม่วง (Makeup Base)
            </button>
            <button
              id="filter-ingredients-orange"
              onClick={() => setActiveFormula('orange')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeFormula === 'orange'
                  ? 'bg-orange-500 text-white shadow-2xs'
                  : 'text-gray-500 hover:text-orange-700'
              }`}
            >
              สูตรสีส้ม (Daily Serum)
            </button>
          </div>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* PURPLE FORMULA INGREDIENTS */}
          {(activeFormula === 'both' || activeFormula === 'purple') &&
            PURPLE_PRODUCT.ingredients.map((ing, idx) => {
              const IconComp = getIcon(ing.icon);
              return (
                <motion.div
                  key={`purple-${idx}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl p-6 border border-purple-100 shadow-2xs hover:border-purple-300 hover:shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-700 uppercase">
                        สูตรสีม่วง
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#111827]">
                      {ing.thaiName}
                    </h3>
                    <div className="text-xs font-semibold text-purple-600 font-mono mt-0.5">
                      {ing.name}
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 mt-3 leading-relaxed">
                      {ing.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-purple-50 flex items-center gap-1.5 text-xs font-bold text-purple-900">
                    <Check className="w-3.5 h-3.5 text-purple-600" />
                    <span>{ing.benefit}</span>
                  </div>
                </motion.div>
              );
            })}

          {/* ORANGE FORMULA INGREDIENTS */}
          {(activeFormula === 'both' || activeFormula === 'orange') &&
            ORANGE_PRODUCT.ingredients.map((ing, idx) => {
              const IconComp = getIcon(ing.icon);
              return (
                <motion.div
                  key={`orange-${idx}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl p-6 border border-orange-100 shadow-2xs hover:border-orange-300 hover:shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-50 text-orange-700 uppercase">
                        สูตรสีส้ม
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#111827]">
                      {ing.thaiName}
                    </h3>
                    <div className="text-xs font-semibold text-orange-600 font-mono mt-0.5">
                      {ing.name}
                    </div>

                    <p className="text-xs sm:text-sm text-gray-500 mt-3 leading-relaxed">
                      {ing.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-orange-50 flex items-center gap-1.5 text-xs font-bold text-orange-800">
                    <Check className="w-3.5 h-3.5 text-orange-500" />
                    <span>{ing.benefit}</span>
                  </div>
                </motion.div>
              );
            })}
        </div>

        {/* Clinical Quality Seal Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#111827] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 font-extrabold text-xl shadow-xs">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-orange-400">
                DERMATOLOGIST VERIFIED
              </div>
              <h3 className="text-lg sm:text-xl font-bold mt-0.5">
                ผ่านการทดสอบทางผิวหนัง ปลอดภัยแม้ผิวแพ้ง่ายและเป็นสิว
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                มาตรฐานการผลิตระดับสากล ปราศจากสารระคายเคือง 5 ชนิด ไร้การทดลองกับสัตว์ (Cruelty-Free)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-center">
              <div className="text-sm font-extrabold text-orange-400">0%</div>
              <div className="text-[10px] text-gray-400">สารตกค้าง</div>
            </div>
            <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-center">
              <div className="text-sm font-extrabold text-emerald-400">100%</div>
              <div className="text-[10px] text-gray-400">ความพึงพอใจ</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
