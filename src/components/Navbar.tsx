import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, MessageCircle, Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../data/productData';

interface NavbarProps {
  onOpenQuiz: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuiz }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'เรื่องราวแบรนด์', href: '#story-section' },
    { name: 'ผลิตภัณฑ์', href: '#duo-showcase' },
    { name: 'สารสกัดธรรมชาติ', href: '#science-section' },
    { name: 'วิธีใช้', href: '#usage-section' },
    { name: 'เปรียบเทียบสูตร', href: '#comparison-section' },
    { name: 'คำถามที่พบบ่อย', href: '#faq-section' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileMenuOpen(false);

      const targetId = href.replace('#', '');
      const element = document.getElementById(targetId);
      if (element) {
        // Small timeout allows mobile menu collapse animation without disrupting scroll offset calculation
        setTimeout(() => {
          const headerOffset = 75;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          if (window.history.pushState) {
            window.history.pushState(null, '', href);
          }
        }, 50);
      }
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-gray-100 py-3.5'
          : 'bg-white/80 backdrop-blur-sm border-b border-gray-100/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo - Sleek Interface style */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (window.history.pushState) {
              window.history.pushState(null, '', window.location.pathname);
            }
          }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="text-2xl sm:text-3xl font-black tracking-tighter text-[#111827] font-['Plus_Jakarta_Sans',sans-serif]">
            VAYRA<span className="text-orange-500">.</span>
          </div>
          <span className="hidden md:inline-block text-[10px] uppercase font-bold tracking-[0.2em] px-2 py-0.5 rounded bg-gray-100 text-gray-700">
            DERMATOLOGY
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#4B5563]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="hover:text-orange-500 transition-colors py-1 relative cursor-pointer"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons & Sleek Social Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Quick Quiz Button */}
          <button
            id="nav-quiz-btn"
            onClick={onOpenQuiz}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-100 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>ค้นหาสูตรที่ใช่</span>
          </button>

          {/* Social Icons Strip (LINE & Mail) */}
          <div className="flex items-center gap-2 border-l border-gray-200 pl-3">
            <a
              href={BRAND_CONFIG.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-[#06C755] rounded-full text-white hover:opacity-90 transition-opacity shadow-xs"
              title="LINE Official Support"
              aria-label="LINE Official Support"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M24 10.3c0-4.6-5.4-8.3-12-8.3S0 5.7 0 10.3c0 4.1 4.3 7.5 10 8.1.4.1.9.4 1 .9.1.5 0 1.2-.2 1.8 0 0-.2 1.1-.2 1.4 0 .4.2.3.4.2.3-.1 4.5-2.7 6.1-4.6 4.1-1.9 6.9-4.8 6.9-7.8z"/>
              </svg>
            </a>
            <a
              href={`mailto:${BRAND_CONFIG.email}`}
              className="p-2 bg-[#1F2937] rounded-full text-white hover:opacity-90 transition-opacity shadow-xs"
              title="Email Us"
              aria-label="Email Us"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* TikTok Shop CTA */}
          <a
            id="nav-tiktok-cta"
            href={BRAND_CONFIG.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#111827] hover:bg-black text-white shadow-xs hover:shadow transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />
            <span>TikTok Shop</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>

        {/* Mobile Action & Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            id="mobile-quiz-trigger-header"
            href={BRAND_CONFIG.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#111827] text-white shadow-xs"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />
            <span>TikTok Shop</span>
            <ArrowUpRight className="w-3 h-3 opacity-70" />
          </a>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-100 px-4 pt-3 pb-6 shadow-xl"
          >
            <div className="flex flex-col space-y-1 py-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-3 py-2.5 rounded-xl text-gray-800 font-semibold text-base hover:bg-gray-100/80 active:bg-orange-50 active:text-orange-600 transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                <button
                  id="mobile-menu-quiz-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuiz();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-purple-50 text-purple-700 border border-purple-100"
                >
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  <span>แบบทดสอบวิเคราะห์สูตรผิวที่เหมาะกับคุณ</span>
                </button>
                <a
                  id="mobile-menu-tiktok-btn"
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold bg-[#111827] text-white"
                >
                  <ShoppingBag className="w-4 h-4 text-orange-400" />
                  <span>สั่งซื้อผ่าน TikTok Shop (ของแท้ 100%)</span>
                </a>
                <a
                  id="mobile-menu-line-btn"
                  href={BRAND_CONFIG.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold bg-[#06C755] text-white"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>ปรึกษาผู้เชี่ยวชาญผิวผ่าน LINE Official</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
