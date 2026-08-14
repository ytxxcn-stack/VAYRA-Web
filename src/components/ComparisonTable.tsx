import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ShoppingBag, ArrowUpRight, Sparkles, ShieldCheck, Sun, Sparkle } from 'lucide-react';
import { COMPARISON_DATA, BRAND_CONFIG } from '../data/productData';

export const ComparisonTable: React.FC = () => {
  const [mobileTab, setMobileTab] = useState<'both' | 'orange' | 'purple'>('both');

  return (
    <section id="comparison-section" className="py-12 sm:py-20 md:py-28 bg-[#F9FAFB] relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-2 inline-block">
            ตารางเปรียบเทียบ 2 สูตร
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight">
            เลือกสูตรที่ตรงกับไลฟ์สไตล์ของคุณ
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-500">
            สรุปความแตกต่างแบบหมัดต่อหมัด เพื่อให้คุณตัดสินใจเลือกสูตรที่ใช่ได้ทันที
          </p>

          {/* Mobile View Mode Switcher (Visible on Mobile only) */}
          <div className="mt-6 inline-flex p-1 bg-gray-200/70 rounded-2xl md:hidden w-full max-w-sm">
            <button
              onClick={() => setMobileTab('both')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                mobileTab === 'both'
                  ? 'bg-white text-gray-900 shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              เปรียบเทียบเคียงข้าง
            </button>
            <button
              onClick={() => setMobileTab('orange')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                mobileTab === 'orange'
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              สูตรสีส้ม
            </button>
            <button
              onClick={() => setMobileTab('purple')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                mobileTab === 'purple'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              สูตรสีม่วง
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* MOBILE VIEW (CARD BASED, OPTIMIZED FOR PHONES)            */}
        {/* ======================================================== */}
        <div className="block md:hidden space-y-4">
          {/* Mobile Side-by-side / Feature breakdown */}
          {mobileTab === 'both' && (
            <div className="space-y-3">
              {/* Quick Product Top Badges */}
              <div className="grid grid-cols-2 gap-2 sticky top-16 z-20 bg-[#F9FAFB]/95 backdrop-blur-md py-2 -mx-2 px-2 border-b border-gray-200/60">
                <div className="bg-orange-500 text-white p-2.5 rounded-xl text-center shadow-xs">
                  <div className="text-[10px] uppercase font-bold opacity-90">สูตรสีส้ม</div>
                  <div className="text-xs font-extrabold truncate">Lightweight</div>
                  <div className="text-[9px] opacity-85 mt-0.5">SPF50 PA+++</div>
                </div>
                <div className="bg-purple-600 text-white p-2.5 rounded-xl text-center shadow-xs">
                  <div className="text-[10px] uppercase font-bold opacity-90">สูตรสีม่วง</div>
                  <div className="text-xs font-extrabold truncate">Makeup Base</div>
                  <div className="text-[9px] opacity-85 mt-0.5">SPF50 PA+++</div>
                </div>
              </div>

              {/* Feature Cards Loop */}
              {COMPARISON_DATA.map((row, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-3.5 border border-gray-200/80 shadow-2xs"
                >
                  <div className="text-xs font-bold text-gray-500 mb-2 pb-1.5 border-b border-gray-100 flex items-center justify-between">
                    <span>{row.feature}</span>
                    <span className="text-[10px] font-mono text-gray-400">0{idx + 1}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {/* Orange Side */}
                    <div className="bg-orange-50/40 rounded-xl p-2.5 border border-orange-100/60 flex flex-col justify-between">
                      <div className="flex items-start gap-1.5 text-gray-800">
                        <Check className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                        <span className="leading-snug text-[11px] font-medium">{row.orange}</span>
                      </div>
                    </div>
                    {/* Purple Side */}
                    <div className="bg-purple-50/40 rounded-xl p-2.5 border border-purple-100/60 flex flex-col justify-between">
                      <div className="flex items-start gap-1.5 text-gray-800">
                        <Check className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                        <span className="leading-snug text-[11px] font-medium">{row.purple}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Mobile Buy Buttons Grid */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <a
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-2 rounded-xl text-xs font-bold bg-orange-500 active:bg-orange-600 text-white shadow-sm flex items-center justify-center gap-1 text-center"
                >
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span>ช้อปสีส้ม</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" />
                </a>
                <a
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-2 rounded-xl text-xs font-bold bg-purple-600 active:bg-purple-700 text-white shadow-sm flex items-center justify-center gap-1 text-center"
                >
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span>ช้อปสีม่วง</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" />
                </a>
              </div>
            </div>
          )}

          {/* Single Orange Card View */}
          {mobileTab === 'orange' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border-2 border-orange-200 p-4 shadow-xs"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-orange-100">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                  <Sun className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-orange-600">Daily Sun Serum</div>
                  <h3 className="text-base font-extrabold text-[#111827]">สูตรสีส้ม (Lightweight)</h3>
                  <p className="text-xs text-gray-500">บางเบาดุจน้ำ • เหมาะกับทุกวันและผิวหน้าสด</p>
                </div>
              </div>

              <div className="divide-y divide-gray-100 mt-3">
                {COMPARISON_DATA.map((row, idx) => (
                  <div key={idx} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                    <span className="text-gray-500 shrink-0 w-28 font-medium">{row.feature}</span>
                    <span className="font-semibold text-gray-800 text-right">{row.orange}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-orange-100">
                <a
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-sm font-bold bg-orange-500 text-white shadow-sm flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>สั่งซื้อสูตรสีส้มบน TikTok Shop</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}

          {/* Single Purple Card View */}
          {mobileTab === 'purple' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border-2 border-purple-200 p-4 shadow-xs"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-purple-100">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-purple-600">Makeup Base Sunscreen</div>
                  <h3 className="text-base font-extrabold text-[#111827]">สูตรสีม่วง (Invisible UV)</h3>
                  <p className="text-xs text-gray-500">ไพรเมอร์เบส • ล็อกเมคอัพ เบลอรูขุมขน ป้องกันสิว</p>
                </div>
              </div>

              <div className="divide-y divide-gray-100 mt-3">
                {COMPARISON_DATA.map((row, idx) => (
                  <div key={idx} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                    <span className="text-gray-500 shrink-0 w-28 font-medium">{row.feature}</span>
                    <span className="font-semibold text-gray-800 text-right">{row.purple}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-purple-100">
                <a
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-sm font-bold bg-purple-600 text-white shadow-sm flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>สั่งซื้อสูตรสีม่วงบน TikTok Shop</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </div>

        {/* ======================================================== */}
        {/* DESKTOP / TABLET VIEW (ELEGANT FULL COMPARISON TABLE)     */}
        {/* ======================================================== */}
        <div className="hidden md:block bg-white rounded-3xl border border-gray-200 shadow-2xs overflow-hidden max-w-5xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[650px]">
              {/* Table Header */}
              <thead>
                <tr className="border-b border-gray-100 bg-[#F9FAFB]">
                  <th className="p-4 sm:p-6 text-xs font-bold text-gray-400 uppercase tracking-widest w-1/4">
                    คุณสมบัติ
                  </th>
                  <th className="p-4 sm:p-6 w-3/8 bg-orange-50/40 border-x border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                      <span className="font-extrabold text-[#111827] text-sm sm:text-base">
                        สูตรสีส้ม (Lightweight)
                      </span>
                    </div>
                    <p className="text-xs text-orange-700 font-medium mt-1">
                      บางเบาดุจน้ำ • ใช้ได้ทุกวัน
                    </p>
                  </th>
                  <th className="p-4 sm:p-6 w-3/8 bg-purple-50/40">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                      <span className="font-extrabold text-[#111827] text-sm sm:text-base">
                        สูตรสีม่วง (Invisible UV)
                      </span>
                    </div>
                    <p className="text-xs text-purple-700 font-medium mt-1">
                      เมคอัพเบส • ล็อกหน้าเป๊ะ
                    </p>
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {COMPARISON_DATA.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`hover:bg-gray-50/80 transition-colors ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'
                    }`}
                  >
                    {/* Feature Name */}
                    <td className="p-4 sm:p-5 font-bold text-[#111827]">
                      {row.feature}
                    </td>

                    {/* Orange Product Spec */}
                    <td className="p-4 sm:p-5 text-gray-600 bg-orange-50/20 border-x border-gray-100 font-medium">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span>{row.orange}</span>
                      </div>
                    </td>

                    {/* Purple Product Spec */}
                    <td className="p-4 sm:p-5 text-gray-600 bg-purple-50/20 font-medium">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                        <span>{row.purple}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

              {/* Table Footer with Direct Buy Buttons */}
              <tfoot>
                <tr className="border-t border-gray-100 bg-[#F9FAFB]">
                  <td className="p-4 sm:p-6 font-bold text-xs text-gray-500 uppercase tracking-wider">
                    สั่งซื้อทันที
                  </td>
                  <td className="p-4 sm:p-6 border-x border-gray-100 bg-orange-50/20">
                    <a
                      href={BRAND_CONFIG.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-2xs flex items-center justify-center gap-1.5 transition-all"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ช้อปสูตรสีส้ม (TikTok)</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  </td>
                  <td className="p-4 sm:p-6 bg-purple-50/20">
                    <a
                      href={BRAND_CONFIG.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-2xs flex items-center justify-center gap-1.5 transition-all"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ช้อปสูตรสีม่วง (TikTok)</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

