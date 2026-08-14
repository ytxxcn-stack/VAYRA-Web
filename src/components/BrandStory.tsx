import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, HeartHandshake, Leaf, Droplets, SunDim } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section id="story-section" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-[#111827] p-8 sm:p-10 text-white shadow-xl overflow-hidden border border-gray-800">
              {/* Subtle ambient light */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl" />

              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/10 text-xs font-semibold text-orange-400 font-mono tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>THE VAYRA PHILOSOPHY</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  “ในสภาพอากาศเมืองไทย สิ่งที่ผิวต้องการที่สุด ไม่ใช่แค่ตัวเลขกันแดดสูงๆ แต่คือ ‘การบำรุงและฟื้นฟูผิว’ ที่แท้จริง”
                </h3>

                <p className="text-sm text-gray-300 leading-relaxed">
                  เราเชื่อว่ากันแดดที่ดีต้องไม่เป็นภาระของผิว แทนที่จะอัดแน่นไปด้วยสารเคมีหนาหนัก VAYRA จึงคิดค้นในรูปแบบ <strong className="text-orange-300 font-semibold">“เซรั่มบำรุงผิวในตัว”</strong> ที่อุดมด้วยสารสกัดธรรมชาติเข้มข้น ปกป้องพร้อมปลอบประโลมผิวจากความร้อนตลอดวัน
                </p>

                <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-black text-orange-400 font-mono">Skin-First</div>
                    <div className="text-xs text-gray-400 mt-0.5">เน้นการฟื้นฟูเกราะผิว</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-purple-400 font-mono">5-FREE</div>
                    <div className="text-xs text-gray-400 mt-0.5">อ่อนโยน ไม่อุดตันรูขุมขน</div>
                  </div>
                </div>

                {/* Key Actives Pill Highlight */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mt-2">
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                    <span>สารบำรุงธรรมชาติเกรดพรีเมียม</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-gray-200">
                    <span className="px-2 py-0.5 bg-white/10 rounded-md">Centella Asiatica (CICA)</span>
                    <span className="px-2 py-0.5 bg-white/10 rounded-md">Panthenol (B5)</span>
                    <span className="px-2 py-0.5 bg-white/10 rounded-md">Bisabolol</span>
                    <span className="px-2 py-0.5 bg-white/10 rounded-md">Niacinamide</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 inline-block">
              ปรัชญาแห่งการดูแลผิว (Skin Nourishment First)
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight leading-snug">
              ก้าวข้ามแค่ตัวเลข SPF สู่การ “บำรุงลึกถึงชั้นผิว” ทุกครั้งที่ทา
            </h2>

            <div className="space-y-4 text-base text-gray-600 leading-relaxed">
              <p>
                ในเมืองไทยที่อุณหภูมิแตะ 35°C–40°C หลายคนมักเข้าใจผิดว่ายิ่งเลือกกันแดดที่มีค่า SPF สูงลิ่วจะยิ่งดี แต่ในความเป็นจริง <strong className="text-gray-900 font-semibold">กันแดดที่มีเนื้อหนาหนักและเต็มไปด้วยฟิลเตอร์เคมีเข้มข้นเกินไป มักจะกักเก็บความร้อน อุดตันรูขุมขน และทำให้ผิวเกิดสิวหรือระคายเคืองได้ง่ายขึ้น</strong>
              </p>

              <p>
                ผิวของคนไทยต้องเผชิญทั้งแดดเผา เหงื่อไคล และการเปลี่ยนอุณหภูมิระหว่างความร้อนภายนอกกับห้องแอร์แห้งเย็น สิ่งที่ผิวต้องการมากที่สุด <strong className="text-gray-900 font-semibold">ไม่ใช่แค่เกราะสะท้อนแสงแดด แต่คือ ‘สารบำรุงที่ช่วยซ่อมแซมและปลอบประโลมผิว’</strong> (Soothing & Barrier Repair)
              </p>

              <p className="text-sm bg-orange-50/60 p-3.5 rounded-xl border border-orange-100/80 text-orange-950 font-medium">
                ✨ VAYRA จึงไม่เน้นการแข่งขันด้วยตัวเลขกันแดดเกินความจำเป็น แต่เราโฟกัสที่ <strong>“ความบริสุทธิ์ของสารอาหารผิว”</strong> เปลี่ยนกันแดดให้เป็นขั้นตอนสกินแคร์เซรั่มที่เติมความชุ่มชื้น ลดรอยแดง เสริมเกราะป้องกันผิว และให้ผิวหายใจได้อย่างเต็มที่ตลอดวัน
              </p>
            </div>

            {/* 3 Core Care Pillars */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F9FAFB] border border-gray-200">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <SunDim className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">
                    More Than Sun Protection: เน้นการบำรุงมากกว่าแค่บล็อกแดด
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    ลดความหนักของฟิลเตอร์สารเคมีลงให้อยู่ในระดับที่พอเหมาะ สบายผิว แล้วเติมสารสกัดฟื้นฟูผิวเกรดเซรั่มลงไปอย่างเต็มที่
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F9FAFB] border border-gray-200">
                <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">
                    Active Botanical Care: ปลอบประโลมผิวจากความร้อนและรอยแดง
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    ผสาน <strong>CICA (ใบบัวบก), Bisabolol (คาโมมายล์), Panthenol B5</strong> และ <strong>Niacinamide</strong> ช่วยลดอุณหภูมิผิว ลดการอักเสบ และเสริมปราการผิวให้แข็งแรงระยะยาว
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#F9FAFB] border border-gray-200">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#111827]">
                    Breathable & Non-Comedogenic: ผิวหายใจได้ ไม่อุดตัน ไม่ทำให้เกิดสิว
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    สูตร Water-based Serum บางเบาดุจน้ำ ซึมซาบเข้าบำรุงทันที ปราศจากซิลิโคนหนา น้ำหอม แอลกอฮอล์ และพาราเบน เหมาะกับผิวเป็นสิวง่ายในเขตร้อนชื้น
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
