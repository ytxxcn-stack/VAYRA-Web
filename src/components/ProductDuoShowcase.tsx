import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Shield, 
  Droplets, 
  ShoppingBag, 
  ArrowUpRight,
  Check
} from 'lucide-react';
import { ProductBottleVisual } from './ProductBottleVisual';
import { ORANGE_PRODUCT, PURPLE_PRODUCT, BRAND_CONFIG } from '../data/productData';

export const ProductDuoShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'orange' | 'purple'>('purple');

  const currentProduct = activeTab === 'orange' ? ORANGE_PRODUCT : PURPLE_PRODUCT;

  return (
    <section id="duo-showcase" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600 mb-2 inline-block">
            นวัตกรรมสูตรเจาะลึก
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            สัมผัสความต่างที่ออกแบบเพื่อผิวคุณ
          </h2>
          <p className="mt-3 text-base text-gray-500">
            สลับดูรายละเอียดเชิงลึกของแต่ละสูตร ทั้งเนื้อสัมผัส สารสกัดเด่น และผลลัพธ์บนผิวจริง
          </p>
        </div>

        {/* Big Interactive Product Showcase Card */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Top Switcher Tabs */}
          <div className="grid grid-cols-2 border-b border-gray-100 bg-[#F9FAFB]">
            <button
              id="showcase-tab-purple"
              onClick={() => setActiveTab('purple')}
              className={`py-4 px-6 text-center text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'purple'
                  ? 'bg-white text-purple-700 border-b-2 border-purple-600 shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-purple-600" />
              <span>สูตรสีม่วง : Invisible UV Serum (Makeup Base)</span>
            </button>

            <button
              id="showcase-tab-orange"
              onClick={() => setActiveTab('orange')}
              className={`py-4 px-6 text-center text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'orange'
                  ? 'bg-white text-orange-600 border-b-2 border-orange-500 shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
              <span>สูตรสีส้ม : Lightweight Sun Serum (Daily Comfort)</span>
            </button>
          </div>

          {/* Main Showcase Content */}
          <div className="p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Column: Visual & Bottle Showcase */}
                <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#F9FAFB] border border-gray-100">
                  <div className="mb-4">
                    <ProductBottleVisual type={activeTab} size="hero" />
                  </div>

                  {/* Quick Specs Chips */}
                  <div className="w-full grid grid-cols-2 gap-2 text-center pt-4 border-t border-gray-100">
                    <div className="p-2.5 rounded-xl bg-white border border-gray-100">
                      <div className="text-[10px] text-gray-400 font-semibold uppercase">ระดับกันแดด</div>
                      <div className="text-xs font-extrabold text-[#111827] mt-0.5">{currentProduct.spf}</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-gray-100">
                      <div className="text-[10px] text-gray-400 font-semibold uppercase">ขนาดบรรจุ</div>
                      <div className="text-xs font-extrabold text-[#111827] mt-0.5">{currentProduct.netWeight}</div>
                    </div>
                  </div>

                  {/* Buy Button */}
                  <a
                    id={`showcase-buy-${activeTab}`}
                    href={BRAND_CONFIG.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 w-full py-3.5 rounded-xl text-center font-bold text-xs sm:text-sm text-white shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 ${
                      activeTab === 'orange'
                        ? 'bg-orange-500 hover:bg-orange-600'
                        : 'bg-purple-600 hover:bg-purple-700'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>สั่งซื้อ {currentProduct.name} (TikTok Shop)</span>
                    <ArrowUpRight className="w-4 h-4 opacity-80" />
                  </a>
                </div>

                {/* Right Column: Deep Formula & Texture Specs */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Title & Tagline */}
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold mb-2 bg-gray-100 text-gray-800 uppercase tracking-wider">
                      <span>{currentProduct.category}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                      {currentProduct.name}
                    </h3>
                    <p className="text-sm font-medium text-gray-500 mt-1 font-mono">
                      {currentProduct.thaiName}
                    </p>
                    <p className="text-base text-gray-700 mt-3 font-medium leading-relaxed">
                      {currentProduct.tagline}
                    </p>
                  </div>

                  {/* Texture & Finish Highlights Card */}
                  <div className="p-5 rounded-2xl bg-[#F9FAFB] border border-gray-100 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#111827] uppercase tracking-wider">
                      <Droplets className="w-4 h-4 text-blue-600" />
                      <span>ลักษณะเนื้อสัมผัส (Texture Experience)</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal">
                      {currentProduct.texture}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#111827] uppercase tracking-wider pt-2 border-t border-gray-200/60">
                      <Sparkles className="w-4 h-4 text-orange-500" />
                      <span>ผลลัพธ์บนผิว (Finish Look)</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal">
                      {currentProduct.finish}
                    </p>
                  </div>

                  {/* Key Features List */}
                  <div>
                    <h4 className="text-xs font-bold text-[#111827] uppercase tracking-wider mb-3">
                      คุณประโยชน์หลักที่โดดเด่น:
                    </h4>
                    <div className="space-y-2.5">
                      {currentProduct.keyFeatures.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              activeTab === 'orange'
                                ? 'bg-orange-50 text-orange-600'
                                : 'bg-purple-50 text-purple-700'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 5-FREE Safety Badges */}
                  <div className="pt-3 border-t border-gray-100">
                    <div className="text-xs font-bold text-[#111827] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-emerald-600" />
                      <span>ความปลอดภัยสูงสุดสำหรับผิวแพ้ง่าย (5-FREE Guarantee)</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {currentProduct.freeOf.map((freeItem, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100"
                        >
                          ✓ {freeItem}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
