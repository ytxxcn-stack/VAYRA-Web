import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Sparkles, 
  ShoppingBag, 
  MessageCircle,
  RefreshCw,
  Award
} from 'lucide-react';
import { QUIZ_QUESTIONS, BRAND_CONFIG } from '../data/productData';
import { ProductBottleVisual } from './ProductBottleVisual';

interface SkinQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SkinQuizModal: React.FC<SkinQuizModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<'orange' | 'purple' | 'both' | null>(null);

  const handleSelectOption = (preference: 'orange' | 'purple' | 'both') => {
    const nextAnswers = [...answers, preference];
    setAnswers(nextAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate outcome
      const orangeCount = nextAnswers.filter(a => a === 'orange').length;
      const purpleCount = nextAnswers.filter(a => a === 'purple').length;
      
      if (orangeCount > purpleCount) {
        setResult('orange');
      } else if (purpleCount > orangeCount) {
        setResult('purple');
      } else {
        setResult('both');
      }
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
  };

  if (!isOpen) return null;

  const currentQ = QUIZ_QUESTIONS[currentStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#111827]/60 backdrop-blur-xs"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden z-10 max-h-[90vh] flex flex-col"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-[#F9FAFB]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#111827] text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-orange-400" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#111827]">
                แบบประเมินสูตรกันแดด VAYRA
              </h3>
              <p className="text-xs text-gray-400">
                {result ? 'ผลการวิเคราะห์ผิวของคุณ' : `คำถามที่ ${currentStep + 1} จาก ${QUIZ_QUESTIONS.length}`}
              </p>
            </div>
          </div>

          <button
            id="close-quiz-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          {!result ? (
            <div>
              {/* Progress Bar */}
              <div className="w-full bg-gray-100 h-1.5 rounded-full mb-8 overflow-hidden">
                <div
                  className="bg-orange-500 h-full transition-all duration-300 rounded-full"
                  style={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              {/* Question */}
              <div className="mb-6">
                <h4 className="text-xl sm:text-2xl font-extrabold text-[#111827]">
                  {currentQ.question}
                </h4>
                <p className="text-xs sm:text-sm text-gray-500 mt-1.5">
                  {currentQ.subtext}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    id={`quiz-option-${currentStep}-${idx}`}
                    onClick={() => handleSelectOption(opt.preference)}
                    className="w-full p-4 sm:p-5 rounded-2xl border border-gray-200 text-left hover:border-gray-900 hover:bg-gray-50/50 transition-all group flex items-start gap-4 cursor-pointer"
                  >
                    <div className="w-5 h-5 rounded-full border border-gray-300 group-hover:border-gray-900 group-hover:bg-[#111827] flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-white opacity-0 group-hover:opacity-100" />
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-bold text-[#111827]">
                        {opt.label}
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">
                        {opt.description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Result Screen */
            <div className="text-center py-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 mb-2 inline-block">
                สูตรที่แนะนำเฉพาะสำหรับคุณ
              </span>

              {result === 'orange' && (
                <div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                    คุณเหมาะที่สุดกับ{' '}
                    <span className="text-orange-500">VAYRA สูตรสีส้ม</span>
                  </h4>
                  <p className="text-sm font-semibold text-gray-500 mt-1 font-mono">
                    Lightweight Sun Serum (SPF 50 PA+++)
                  </p>
                  <p className="text-sm text-gray-600 mt-3 max-w-lg mx-auto leading-relaxed">
                    ด้วยไลฟ์สไตล์ที่ต้องการความเบาสบาย ทาทุกวัน และไม่ต้องการความเหนอะหนะ สูตรสีส้มที่มี Centella & Panthenol จะมอบความสดชื่น ซึมไวใน 3 วินาที และสบายผิวตลอดทั้งวัน
                  </p>

                  <div className="my-6 flex justify-center">
                    <ProductBottleVisual type="orange" size="sm" showBadges={false} />
                  </div>
                </div>
              )}

              {result === 'purple' && (
                <div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                    คุณเหมาะที่สุดกับ{' '}
                    <span className="text-purple-600">VAYRA สูตรสีม่วง</span>
                  </h4>
                  <p className="text-sm font-semibold text-gray-500 mt-1 font-mono">
                    Invisible UV Serum - Makeup Base (SPF 50 PA+++)
                  </p>
                  <p className="text-sm text-gray-600 mt-3 max-w-lg mx-auto leading-relaxed">
                    ด้วยการแต่งหน้าเป็นประจำ หรือการทำงานหน้าจอคอมพิวเตอร์ สูตรสีม่วงจะทำหน้าที่เป็นเมคอัพเบส ช่วยล็อกเมคอัพให้ติดทน ไม่เป็นคราบ ไม่อุดตัน พร้อมปกป้องแสงสีฟ้าได้อย่างสมบูรณ์แบบ
                  </p>

                  <div className="my-6 flex justify-center">
                    <ProductBottleVisual type="purple" size="sm" showBadges={false} />
                  </div>
                </div>
              )}

              {result === 'both' && (
                <div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
                    คุณเหมาะกับการมี{' '}
                    <span className="text-orange-500">ทั้ง 2 สูตรคู่กัน (The Perfect Duo)</span>
                  </h4>
                  <p className="text-sm text-gray-600 mt-3 max-w-lg mx-auto leading-relaxed">
                    ใช้ <strong className="text-orange-500">สูตรสีส้ม</strong> ในวันสบายๆ ออกกำลังกาย หรือวันหน้าสด และใช้ <strong className="text-purple-600">สูตรสีม่วง</strong> ในวันที่ต้องการแต่งหน้าหรือทำงานหน้าจอ เพื่อการดูแลผิวที่ครบทุกมิติ
                  </p>

                  <div className="my-6 flex items-center justify-center gap-4">
                    <ProductBottleVisual type="orange" size="sm" showBadges={false} />
                    <ProductBottleVisual type="purple" size="sm" showBadges={false} />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2.5 max-w-md mx-auto">
                <a
                  id="quiz-result-tiktok-cta"
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-2xl bg-[#111827] hover:bg-black text-white font-bold text-sm shadow-xs flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-orange-400" />
                  <span>กดสั่งซื้อสูตรนี้บน TikTok Shop (รับส่วนลด)</span>
                </a>

                <a
                  id="quiz-result-line-cta"
                  href={BRAND_CONFIG.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-2xl bg-[#06C755] hover:bg-[#05B34C] text-white font-bold text-xs shadow-2xs flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>ปรึกษาผู้เชี่ยวชาญเพิ่มเติมผ่าน LINE</span>
                </a>

                <button
                  id="quiz-restart-btn"
                  onClick={handleReset}
                  className="w-full py-2 text-xs font-semibold text-gray-400 hover:text-gray-900 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>ทำแบบทดสอบใหม่อีกครั้ง</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
