/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PainPointsSection } from './components/PainPointsSection';
import { ProductDuoShowcase } from './components/ProductDuoShowcase';
import { IngredientsScience } from './components/IngredientsScience';
import { ComparisonTable } from './components/ComparisonTable';
import { UsageGuide } from './components/UsageGuide';
import { BrandStory } from './components/BrandStory';
import { FooterCta } from './components/FooterCta';
import { SkinQuizModal } from './components/SkinQuizModal';
import { StickyBottomBar } from './components/StickyBottomBar';

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1F2937] font-['Prompt',sans-serif] selection:bg-orange-100 selection:text-orange-900 pb-16 sm:pb-0">
      {/* Navigation Bar */}
      <Navbar onOpenQuiz={() => setIsQuizOpen(true)} />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <HeroSection onOpenQuiz={() => setIsQuizOpen(true)} />

        {/* 2. Brand Heritage & Story (Skin nourishment first philosophy) */}
        <BrandStory />

        {/* 3. Deep Product Showcase */}
        <ProductDuoShowcase />

        {/* 4. Pain Points & The Split Strategy */}
        <PainPointsSection />

        {/* 5. Natural Botanical & Clinical Science */}
        <IngredientsScience />

        {/* 6. 3-Step Usage Guide */}
        <UsageGuide />

        {/* 7. Side-by-Side Comparison Table */}
        <ComparisonTable />

        {/* 8. FAQ, Trust & Final Conversion Footer */}
        <FooterCta />
      </main>

      {/* Interactive Skin Diagnostic Quiz Modal */}
      <SkinQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
      />

      {/* Mobile Sticky Conversion Action Strip */}
      <StickyBottomBar onOpenQuiz={() => setIsQuizOpen(true)} />
    </div>
  );
}
