import React from 'react';
import { motion } from 'motion/react';
import { 
  Flame, 
  DropletOff, 
  ShieldAlert, 
  Sparkles, 
  Palette, 
  Compass,
  Monitor,
  SunMedium,
  ArrowUpRight,
  Heart
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/productData';

export const PainPointsSection: React.FC = () => {
  const painPoints = [
    {
      icon: Flame,
      title: 'แดดเมืองไทย ร้อนระอุ UV สูง',
      desc: 'รังสี UVA/UVB ทำลายชั้นคอลลาเจน ทำให้ผิวคล้ำเสีย เกิดฝ้า กระ และริ้วรอยก่อนวัย'
    },
    {
      icon: DropletOff,
      title: 'เหงื่อออกง่าย หน้ามันเยิ้ม',
      desc: 'กันแดดเนื้อหนาหนักทำให้ผิวอึดอัด เกิดความมันส่วนเกิน และเหนียวเหนอะหนะตลอดวัน'
    },
    {
      icon: ShieldAlert,
      title: 'กันแดดอุดตัน สิวเห่อ รูขุมขนกว้าง',
      desc: 'ซิลิโคนหนักและสารระคายเคืองสะสมในรูขุมขน นำไปสู่สิวอุดตันและการอักเสบ'
    },
    {
      icon: Palette,
      title: 'เมคอัพเป็นคราบ หน้าลอย ตกร่อง',
      desc: 'กันแดดไม่เข้ากับรองพื้น ทำให้หน้าวอก หน้าเทา หรือหลุดลอกเป็นขุยระหว่างวัน'
    }
  ];

  return (
    <section id="split-section" className="py-20 md:py-28 bg-[#F9FAFB] relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-2 inline-block">
            ความท้าทายของผิวเมืองร้อน
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            แดดเมืองไทย... ทำไมกันแดดทั่วไปถึงเอาไม่อยู่?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-500 leading-relaxed">
            อากาศร้อนชื้น เหงื่อออก และแสงแดดเข้มข้น ทำให้ผิวต้องการการดูแลที่มากกว่าแค่การกันแดด
          </p>
        </div>

        {/* 4 Pain Points Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {painPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-2xs hover:shadow-sm hover:border-gray-200 transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#111827] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* The Split Solution Showcase Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600 mb-2 inline-block">
            THE DUAL EQUATION
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] tracking-tight">
            ให้กันแดดเป็นมากกว่าแค่การปกป้อง
          </h2>
          <p className="mt-3 text-base sm:text-lg text-gray-500">
            VAYRA คิดค้น 2 คำตอบที่สมบูรณ์แบบ — แยกตามไลฟ์สไตล์และความต้องการของผิวคุณ
          </p>
        </div>

        {/* Scenario Split Cards in Sleek Interface Style */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* PURPLE SECTION: Makeup Base & Urban Screen Defense */}
          <div
            id="purple-details"
            className="rounded-3xl p-8 bg-white border border-purple-100 shadow-xs flex flex-col justify-between hover:border-purple-300 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="px-3 py-1 rounded-md text-xs font-extrabold bg-purple-50 text-purple-700 uppercase tracking-wider">
                  สูตรสีม่วง • MAKEUP BASE PREP
                </span>
                <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-md">
                  กันแดด + ไพรเมอร์
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#111827]">
                หมดปัญหาเมคอัพเป็นคราบ หน้ามันเยิ้ม และผิวอุดตัน
              </h3>
              <p className="text-sm text-gray-600 mt-2.5 leading-relaxed">
                คิดค้นมาเพื่อผู้ที่แต่งหน้าเป็นประจำ หรือทำงานหน้าจอคอมพิวเตอร์ ทำหน้าที่เป็นเมคอัพเบสในตัว ช่วยให้รองพื้นติดทน ไม่ตกร่อง ไม่เป็นขุย พร้อมลดโอกาสเกิดสิว
              </p>

              {/* Target Persona */}
              <div className="mt-6 bg-[#F9FAFB] rounded-2xl p-5 border border-purple-50 space-y-2.5">
                <div className="text-xs font-bold text-purple-900 uppercase tracking-wider">
                  เหมาะเป็นพิเศษสำหรับ:
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                  <Monitor className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>คนทำงานออฟฟิศที่อยู่หน้าจอคอมพิวเตอร์และมือถือ (ปกป้อง Blue Light)</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                  <Palette className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>ผู้ที่ลงรองพื้น คุชชั่น หรือแป้งพัฟ และต้องการให้ผิวเนียนกริบตลอดวัน</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                  <ShieldAlert className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>ผิวเป็นสิวง่าย รูขุมขนกว้าง ด้วยสูตร Non-Comedogenic ไม่อุดตัน</span>
                </div>
              </div>

              {/* 5 Key Natural Actives */}
              <div className="mt-6">
                <div className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">
                  5 สารสกัดอันทรงพลังในสูตรสีม่วง:
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-800">
                    ใบบัวบก (CICA)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-800">
                    ไนอะซินาไมด์ (Vitamin B3)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-800">
                    เปลือกแมกโนเลีย (Magnolia Bark)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-800">
                    ดอกฟีเวอร์ฟิว / คาโมมายล์
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-800">
                    ใบชาเขียวธรรมชาติ
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Visual & CTA */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-xs">
                  50+
                </div>
                <div>
                  <div className="text-xs font-bold text-[#111827]">SPF 50 PA+++</div>
                  <div className="text-[11px] text-purple-700">ปกป้อง UVA, UVB & Blue Light</div>
                </div>
              </div>

              <a
                href={BRAND_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-xs hover:shadow transition-all flex items-center justify-center gap-2"
              >
                <span>สั่งซื้อสูตรสีม่วง</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* ORANGE SECTION: Daily Comfort & Watery Invisible */}
          <div
            id="orange-details"
            className="rounded-3xl p-8 bg-white border border-orange-100 shadow-xs flex flex-col justify-between hover:border-orange-300 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="px-3 py-1 rounded-md text-xs font-extrabold bg-orange-50 text-orange-700 uppercase tracking-wider">
                  สูตรสีส้ม • DAILY COMFORT
                </span>
                <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-md">
                  บางเบาดุจน้ำ ซึมใน 3 วินาที
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#111827]">
                หมดปัญหาทากันแดดแล้วเหนอะหนะหน้า หน้าวอก หน้าเทา
              </h3>
              <p className="text-sm text-gray-600 mt-2.5 leading-relaxed">
                ออกแบบมาเพื่อการใช้งานทุกวัน สำหรับคนชอบความสบายผิวเหมือนไม่ได้ทาอะไร ซึมซาบสู่ผิวทันที ไม่ทิ้งคราบขาว เติมความชุ่มชื้นและเสริมเกราะป้องกันผิว
              </p>

              {/* Target Persona */}
              <div className="mt-6 bg-[#F9FAFB] rounded-2xl p-5 border border-orange-50 space-y-2.5">
                <div className="text-xs font-bold text-orange-900 uppercase tracking-wider">
                  เหมาะเป็นพิเศษสำหรับ:
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                  <SunMedium className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>ทาได้ทุกวัน (Daily Life) เช้าวันทำงาน วันพักผ่อน หรือทาซ้ำระหว่างวัน</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                  <Compass className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>กิจกรรมกลางแจ้ง กีฬา เที่ยวทะเล เหงื่อออกเยอะ ไม่ไหลเยิ้มเข้าตา</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                  <Heart className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>ผู้ชาย หรือคนที่ไม่แต่งหน้า ชอบผิวสดใส สุขภาพดี เป็นธรรมชาติ 100%</span>
                </div>
              </div>

              {/* 5 Key Natural Actives */}
              <div className="mt-6">
                <div className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">
                  5 สารสกัดอันทรงพลังในสูตรสีส้ม:
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-orange-50 text-orange-800">
                    ใบบัวบก (Centella)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-orange-50 text-orange-800">
                    แพนทีนอล (Pro-Vitamin B5)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-orange-50 text-orange-800">
                    บิซาโบโลล (Bisabolol)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-orange-50 text-orange-800">
                    สารสกัดข้าวโอ๊ต (Oat Extract)
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-orange-50 text-orange-800">
                    สารสกัดชาเขียวเข้มข้น
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Visual & CTA */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-xs">
                  50+
                </div>
                <div>
                  <div className="text-xs font-bold text-[#111827]">SPF 50 PA+++</div>
                  <div className="text-[11px] text-orange-600">Broad Spectrum UVA / UVB</div>
                </div>
              </div>

              <a
                href={BRAND_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white shadow-xs hover:shadow transition-all flex items-center justify-center gap-2"
              >
                <span>สั่งซื้อสูตรสีส้ม</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
