import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  Check,
  Zap
} from 'lucide-react';
import { ORANGE_PRODUCT, PURPLE_PRODUCT } from '../data/productData';

export const IngredientsScience: React.FC = () => {
  const [activeFormula, setActiveFormula] = useState<'both' | 'purple' | 'orange'>('purple');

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
    <section id="science-section" className="py-20 md:py-28 bg-[#FAFAFA] relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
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
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1.5 rounded-2xl flex flex-wrap items-center justify-center gap-1.5 border border-gray-200 shadow-2xs">
            <button
              id="filter-ingredients-purple"
              onClick={() => setActiveFormula('purple')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeFormula === 'purple'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-gray-600 hover:text-purple-700 hover:bg-purple-50/50'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-purple-300"></span>
              สูตรสีม่วง (Makeup Base)
            </button>
            <button
              id="filter-ingredients-orange"
              onClick={() => setActiveFormula('orange')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeFormula === 'orange'
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'text-gray-600 hover:text-orange-700 hover:bg-orange-50/50'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-orange-300"></span>
              สูตรสีส้ม (Daily Serum)
            </button>
            <button
              id="filter-ingredients-both"
              onClick={() => setActiveFormula('both')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeFormula === 'both'
                  ? 'bg-[#111827] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/60'
              }`}
            >
              ดูทั้งหมด 2 สูตร (All Actives)
            </button>
          </div>
        </div>

        {/* Dynamic Formula Content */}
        <AnimatePresence mode="wait">
          {/* PURPLE FORMULA ONLY */}
          {activeFormula === 'purple' && (
            <motion.div
              key="purple-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Formula Header Banner */}
              <div className="bg-gradient-to-r from-purple-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-bold mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                    สูตรสีม่วง : สำหรับการแต่งหน้า & ผิวเป็นสิว
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    CICA + Niacinamide Barrier Lock
                  </h3>
                  <p className="text-sm text-purple-200/90 mt-1.5 max-w-2xl">
                    ผสานสารสกัดที่ช่วยควบคุมความมันส่วนเกิน เบลอรูขุมขน และปลอบประโลมผิวจากรอยแดง เป็นเมคอัพเบสในตัว เมคอัพไม่หลุดลอย
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold border border-white/10">คุมมัน 12 ชม.</span>
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold border border-white/10">ไม่เป็นคราบขุย</span>
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-bold border border-white/10">ไม่อุดตันผิว</span>
                </div>
              </div>

              {/* Purple Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PURPLE_PRODUCT.ingredients.map((ing, idx) => {
                  const IconComp = getIcon(ing.icon);
                  return (
                    <div
                      key={`purple-${idx}`}
                      className="bg-white rounded-3xl p-6 border border-purple-100 shadow-2xs hover:border-purple-300 hover:shadow-xs transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
                            <IconComp className="w-6 h-6" />
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 uppercase tracking-wide">
                            สูตรสีม่วง
                          </span>
                        </div>

                        <h4 className="text-lg font-bold text-[#111827]">
                          {ing.thaiName}
                        </h4>
                        <div className="text-xs font-semibold text-purple-600 font-mono mt-0.5">
                          {ing.name}
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">
                          {ing.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-purple-50 flex items-center gap-1.5 text-xs font-bold text-purple-900">
                        <Check className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                        <span>{ing.benefit}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ORANGE FORMULA ONLY */}
          {activeFormula === 'orange' && (
            <motion.div
              key="orange-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Formula Header Banner */}
              <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/25 text-orange-50 text-xs font-bold mb-3">
                    <Sun className="w-3.5 h-3.5 text-amber-200" />
                    สูตรสีส้ม : ทาทุกวัน สบายผิว ซึมไวใน 3 วินาที
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    CICA + Pro-Vitamin B5 Hydration Defense
                  </h3>
                  <p className="text-sm text-orange-100 mt-1.5 max-w-2xl">
                    อุดมด้วยสารสกัดบำรุงล้ำลึก เติมน้ำให้ผิวอิ่มฟู ปลอบประโลมผิวจากความร้อนและรังสีแดด ปกป้องผิวไม่ให้แห้งกร้านตลอดวัน
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <span className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-bold border border-white/20">เนื้อเซรั่มดุจน้ำ</span>
                  <span className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-bold border border-white/20">ไม่เหนอะหนะ</span>
                  <span className="px-3 py-1.5 rounded-xl bg-white/20 text-xs font-bold border border-white/20">ทาซ้ำได้ทั้งวัน</span>
                </div>
              </div>

              {/* Orange Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ORANGE_PRODUCT.ingredients.map((ing, idx) => {
                  const IconComp = getIcon(ing.icon);
                  return (
                    <div
                      key={`orange-${idx}`}
                      className="bg-white rounded-3xl p-6 border border-orange-100 shadow-2xs hover:border-orange-300 hover:shadow-xs transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                            <IconComp className="w-6 h-6" />
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-orange-100 text-orange-800 uppercase tracking-wide">
                            สูตรสีส้ม
                          </span>
                        </div>

                        <h4 className="text-lg font-bold text-[#111827]">
                          {ing.thaiName}
                        </h4>
                        <div className="text-xs font-semibold text-orange-600 font-mono mt-0.5">
                          {ing.name}
                        </div>

                        <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">
                          {ing.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-orange-50 flex items-center gap-1.5 text-xs font-bold text-orange-800">
                        <Check className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span>{ing.benefit}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* BOTH FORMULAS DISPLAYED WITH CLEAR SECTION SPLITS */}
          {activeFormula === 'both' && (
            <motion.div
              key="both-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              {/* PURPLE SECTION */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-purple-200 pb-3">
                  <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black text-sm">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-purple-950">
                      สารสกัดสูตรสีม่วง (Invisible UV Serum - Makeup Base)
                    </h3>
                    <p className="text-xs text-purple-700 font-medium">
                      เน้น CICA + Niacinamide คุมมัน กระชับรูขุมขน และล็อกเมคอัพติดทน
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {PURPLE_PRODUCT.ingredients.map((ing, idx) => {
                    const IconComp = getIcon(ing.icon);
                    return (
                      <div
                        key={`both-purple-${idx}`}
                        className="bg-white rounded-3xl p-6 border border-purple-100 shadow-2xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
                              <IconComp className="w-6 h-6" />
                            </div>
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800">
                              สูตรสีม่วง
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-[#111827]">{ing.thaiName}</h4>
                          <div className="text-xs font-semibold text-purple-600 font-mono mt-0.5">{ing.name}</div>
                          <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">{ing.description}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-purple-50 flex items-center gap-1.5 text-xs font-bold text-purple-900">
                          <Check className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                          <span>{ing.benefit}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ORANGE SECTION */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-orange-200 pb-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black text-sm">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-orange-950">
                      สารสกัดสูตรสีส้ม (Lightweight Sun Serum - Daily Comfort)
                    </h3>
                    <p className="text-xs text-orange-700 font-medium">
                      เน้น CICA + Pro-Vitamin B5 & Bisabolol เติมน้ำ ปลอบประโลมผิวจากแดด สบายผิวทุกวัน
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ORANGE_PRODUCT.ingredients.map((ing, idx) => {
                    const IconComp = getIcon(ing.icon);
                    return (
                      <div
                        key={`both-orange-${idx}`}
                        className="bg-white rounded-3xl p-6 border border-orange-100 shadow-2xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                              <IconComp className="w-6 h-6" />
                            </div>
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-orange-100 text-orange-800">
                              สูตรสีส้ม
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-[#111827]">{ing.thaiName}</h4>
                          <div className="text-xs font-semibold text-orange-600 font-mono mt-0.5">{ing.name}</div>
                          <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">{ing.description}</p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-orange-50 flex items-center gap-1.5 text-xs font-bold text-orange-800">
                          <Check className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                          <span>{ing.benefit}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clinical Quality Seal Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#111827] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shrink-0 font-extrabold text-xl shadow-xs">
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
            <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/10 text-center">
              <div className="text-sm font-extrabold text-orange-400">0%</div>
              <div className="text-[10px] text-gray-400">สารตกค้าง</div>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-white/10 border border-white/10 text-center">
              <div className="text-sm font-extrabold text-emerald-400">100%</div>
              <div className="text-[10px] text-gray-400">ความพึงพอใจ</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
