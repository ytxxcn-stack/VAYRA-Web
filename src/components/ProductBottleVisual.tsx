import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Shield } from 'lucide-react';

interface ProductBottleVisualProps {
  type: 'orange' | 'purple';
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showBadges?: boolean;
  interactive?: boolean;
}

export const ProductBottleVisual: React.FC<ProductBottleVisualProps> = ({
  type,
  size = 'md',
  showBadges = true,
  interactive = true
}) => {
  const isOrange = type === 'orange';
  const [imageError, setImageError] = React.useState(false);
  const imageSrc = isOrange ? '/orange-sunscreen.png' : '/purple-sunscreen.jpg';

  // Sizing container
  const containerClasses = {
    sm: 'w-48 h-64',
    md: 'w-64 h-80',
    lg: 'w-80 h-96',
    hero: 'w-80 sm:w-96 md:w-[420px] h-[400px] sm:h-[460px]'
  }[size];

  return (
    <motion.div
      className={`relative flex items-center justify-center select-none ${containerClasses}`}
      whileHover={interactive ? { y: -6, scale: 1.02 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      {/* Background Subtle Ambient Glow */}
      <div
        className={`absolute inset-0 rounded-full blur-3xl opacity-30 transition-all duration-700 pointer-events-none ${
          isOrange ? 'bg-orange-400/30' : 'bg-purple-300/30'
        }`}
      />

      {/* Floating Badges */}
      {showBadges && (
        <>
          <motion.div
            initial={{ opacity: 0, x: isOrange ? -15 : 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className={`absolute -top-1 ${
              isOrange ? '-left-3' : '-right-3'
            } z-20 px-3 py-1 rounded-full text-xs font-semibold shadow-xs backdrop-blur-md border ${
              isOrange
                ? 'bg-white/95 text-orange-700 border-orange-200'
                : 'bg-white/95 text-purple-700 border-purple-200'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className={`w-3.5 h-3.5 ${isOrange ? 'text-orange-500' : 'text-purple-600'}`} />
              <span className="font-bold">{isOrange ? 'Daily Sun Serum' : 'Makeup Base'}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`absolute bottom-4 ${
              isOrange ? '-right-3' : '-left-3'
            } z-20 px-3 py-1 rounded-xl text-xs font-extrabold shadow-sm border ${
              isOrange
                ? 'bg-orange-500 text-white border-orange-300'
                : 'bg-[#111827] text-white border-gray-700'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-orange-400" />
              <span>SPF 50 PA+++</span>
            </div>
          </motion.div>
        </>
      )}

      {/* PRIMARY: RENDER 100% ORIGINAL UPLOADED PHOTOGRAPH WITH FALLBACK TO VECTOR */}
      {!imageError ? (
        <div className="relative w-full h-full flex items-center justify-center p-2">
          <img
            src={imageSrc}
            alt={isOrange ? 'VAYRA Lightweight Sun Serum' : 'VAYRA Invisible UV Serum'}
            className="w-full h-full object-contain filter drop-shadow-sm transition-transform duration-300"
            onError={() => setImageError(true)}
            loading="eager"
            decoding="async"
          />
        </div>
      ) : !isOrange ? (
        <div className="relative w-full h-full flex items-center justify-center p-2">
          {/* SVG Pure Vector Rendering of the Studio Product Photography */}
          <svg
            viewBox="0 0 400 450"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-h-full drop-shadow-sm object-contain"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Box Gradient: Lilac Purple down to Blush Pink */}
              <linearGradient id="purpleBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#C6B3EE" />
                <stop offset="35%" stopColor="#D5C5F4" />
                <stop offset="65%" stopColor="#E8C3DE" />
                <stop offset="100%" stopColor="#F9ABC1" />
              </linearGradient>

              {/* Box Shadow */}
              <filter id="boxShadow" x="-20%" y="-10%" width="140%" height="130%">
                <feDropShadow dx="-6" dy="12" stdDeviation="10" floodColor="#1e1035" floodOpacity="0.12" />
              </filter>

              {/* Tube Body Gradient */}
              <linearGradient id="purpleTubeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#AC87E8" />
                <stop offset="25%" stopColor="#BEA2F0" />
                <stop offset="60%" stopColor="#DBC4F5" />
                <stop offset="85%" stopColor="#F3B3C8" />
                <stop offset="100%" stopColor="#F8A8BF" />
              </linearGradient>

              {/* Tube 3D Curvature Highlight */}
              <linearGradient id="tubeCurvature" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.15" />
                <stop offset="12%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="30%" stopColor="#ffffff" stopOpacity="0.0" />
                <stop offset="80%" stopColor="#ffffff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
              </linearGradient>

              {/* Tube Cap Gradient */}
              <linearGradient id="tubeCapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7652B8" />
                <stop offset="30%" stopColor="#9C7CE0" />
                <stop offset="70%" stopColor="#8765CC" />
                <stop offset="100%" stopColor="#6744A6" />
              </linearGradient>

              {/* Tube Crimp Gradient */}
              <linearGradient id="crimpGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8E69D4" />
                <stop offset="50%" stopColor="#B393EE" />
                <stop offset="100%" stopColor="#8E69D4" />
              </linearGradient>
            </defs>

            {/* Floor Soft Shadow */}
            <ellipse cx="140" cy="420" rx="45" ry="8" fill="#1e1035" fillOpacity="0.08" />
            <ellipse cx="270" cy="425" rx="38" ry="7" fill="#1e1035" fillOpacity="0.1" />

            {/* ======================================================== */}
            {/* 1. PACKAGING BOX (LEFT SIDE)                             */}
            {/* ======================================================== */}
            <g filter="url(#boxShadow)">
              {/* Box Main Body */}
              <rect x="95" y="45" width="90" height="365" rx="3" fill="url(#purpleBoxGrad)" />
              {/* Subtle top edge highlight */}
              <line x1="95" y1="46" x2="185" y2="46" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.6" />
              {/* Subtle left edge highlight */}
              <line x1="96" y1="46" x2="96" y2="410" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />

              {/* Box Content Group */}
              <g id="box-typography" textAnchor="middle">
                {/* Brand Logo & Name */}
                <path
                  d="M138 135 C136 128 141 123 146 125 C145 131 141 135 138 135 Z"
                  fill="#1f182c"
                />
                <text
                  x="140"
                  y="156"
                  fill="#1f182c"
                  fontSize="17"
                  fontWeight="900"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="2.5"
                >
                  VAYRA
                </text>

                {/* Subtitle */}
                <text
                  x="140"
                  y="180"
                  fill="#2d2141"
                  fontSize="7.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1.2"
                >
                  INVISIBLE
                </text>
                <text
                  x="140"
                  y="191"
                  fill="#2d2141"
                  fontSize="7.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1.2"
                >
                  UV SERUM
                </text>

                {/* SPF Block */}
                <text
                  x="140"
                  y="214"
                  fill="#A21B4F"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.8"
                >
                  SPF
                </text>
                <text
                  x="140"
                  y="238"
                  fill="#A21B4F"
                  fontSize="24"
                  fontWeight="900"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="-0.5"
                >
                  50
                </text>
                <text
                  x="140"
                  y="251"
                  fill="#A21B4F"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1"
                >
                  PA+++
                </text>

                {/* Makeup Base Pill */}
                <rect
                  x="108"
                  y="262"
                  width="64"
                  height="13"
                  rx="6.5"
                  fill="#6c4d7d"
                  fillOpacity="0.45"
                  stroke="#ffffff"
                  strokeWidth="0.5"
                  strokeOpacity="0.4"
                />
                <text
                  x="140"
                  y="271.5"
                  fill="#ffffff"
                  fontSize="6.5"
                  fontWeight="700"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.2"
                >
                  Makeup Base
                </text>

                {/* UVA/UVB PROTECTION & Actives */}
                <text
                  x="140"
                  y="298"
                  fill="#2d1c3a"
                  fontSize="7"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.8"
                >
                  UVA/UVB
                </text>
                <line x1="120" y1="301" x2="160" y2="301" stroke="#2d1c3a" strokeWidth="0.7" />
                <text
                  x="140"
                  y="309"
                  fill="#2d1c3a"
                  fontSize="6"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.8"
                >
                  PROTECTION
                </text>
                <text
                  x="140"
                  y="318"
                  fill="#442a54"
                  fontSize="5.5"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  CICA + Niacinamide
                </text>

                {/* Net Weight at bottom */}
                <text
                  x="140"
                  y="348"
                  fill="#442a54"
                  fontSize="5.5"
                  fontWeight="600"
                  fontFamily="monospace"
                  opacity="0.85"
                >
                  Net Wt. 30g / 1.06 oz.
                </text>
              </g>
            </g>

            {/* ======================================================== */}
            {/* 2. SQUEEZE TUBE (RIGHT SIDE)                             */}
            {/* ======================================================== */}
            <g>
              {/* Top Crimp */}
              <path
                d="M225 60 L315 60 L313 74 L227 74 Z"
                fill="url(#crimpGrad)"
                stroke="#8E69D4"
                strokeWidth="0.5"
              />
              {/* Crimp Grooves */}
              <line x1="235" y1="60" x2="235" y2="74" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.4" />
              <line x1="245" y1="60" x2="245" y2="74" stroke="#441a78" strokeWidth="0.8" strokeOpacity="0.3" />
              <line x1="255" y1="60" x2="255" y2="74" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.4" />
              <line x1="265" y1="60" x2="265" y2="74" stroke="#441a78" strokeWidth="0.8" strokeOpacity="0.3" />
              <line x1="275" y1="60" x2="275" y2="74" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.4" />
              <line x1="285" y1="60" x2="285" y2="74" stroke="#441a78" strokeWidth="0.8" strokeOpacity="0.3" />
              <line x1="295" y1="60" x2="295" y2="74" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.4" />
              <line x1="305" y1="60" x2="305" y2="74" stroke="#441a78" strokeWidth="0.8" strokeOpacity="0.3" />

              {/* Main Tube Body Contour */}
              <path
                d="M227 74 Q232 230 242 360 L298 360 Q308 230 313 74 Z"
                fill="url(#purpleTubeGrad)"
              />
              {/* Tube 3D Specular / Curvature Lighting Overlay */}
              <path
                d="M227 74 Q232 230 242 360 L298 360 Q308 230 313 74 Z"
                fill="url(#tubeCurvature)"
              />

              {/* Tube Screw Cap at Bottom */}
              <path
                d="M243 360 L297 360 L296 414 Q296 422 270 422 Q244 422 244 414 Z"
                fill="url(#tubeCapGrad)"
                stroke="#6744A6"
                strokeWidth="0.5"
              />
              {/* Cap Grip texture */}
              <line x1="250" y1="362" x2="250" y2="416" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.3" />
              <line x1="260" y1="362" x2="260" y2="418" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.4" />
              <line x1="270" y1="362" x2="270" y2="418" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.3" />
              <line x1="280" y1="362" x2="280" y2="418" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.4" />
              <line x1="290" y1="362" x2="290" y2="416" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.3" />

              {/* Tube Printed Content Group */}
              <g id="tube-typography" textAnchor="middle">
                {/* Leaf mark */}
                <path
                  d="M268 116 C266 109 271 104 276 106 C275 112 271 116 268 116 Z"
                  fill="#1f182c"
                />
                {/* Brand Name */}
                <text
                  x="270"
                  y="136"
                  fill="#1f182c"
                  fontSize="17"
                  fontWeight="900"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="2.5"
                >
                  VAYRA
                </text>

                {/* Subtitle */}
                <text
                  x="270"
                  y="160"
                  fill="#2d2141"
                  fontSize="7.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1.2"
                >
                  INVISIBLE
                </text>
                <text
                  x="270"
                  y="171"
                  fill="#2d2141"
                  fontSize="7.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1.2"
                >
                  UV SERUM
                </text>

                {/* SPF 50 Block */}
                <text
                  x="270"
                  y="194"
                  fill="#A21B4F"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.8"
                >
                  SPF
                </text>
                <text
                  x="270"
                  y="218"
                  fill="#A21B4F"
                  fontSize="25"
                  fontWeight="900"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="-0.5"
                >
                  50
                </text>
                <text
                  x="270"
                  y="232"
                  fill="#A21B4F"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1"
                >
                  PA+++
                </text>

                {/* Makeup Base Pill */}
                <rect
                  x="238"
                  y="244"
                  width="64"
                  height="13"
                  rx="6.5"
                  fill="#6c4d7d"
                  fillOpacity="0.5"
                  stroke="#ffffff"
                  strokeWidth="0.5"
                  strokeOpacity="0.4"
                />
                <text
                  x="270"
                  y="253.5"
                  fill="#ffffff"
                  fontSize="6.5"
                  fontWeight="700"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.2"
                >
                  Makeup Base
                </text>

                {/* UVA/UVB PROTECTION & Actives */}
                <text
                  x="270"
                  y="280"
                  fill="#2d1c3a"
                  fontSize="7"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.8"
                >
                  UVA/UVB
                </text>
                <line x1="250" y1="283" x2="290" y2="283" stroke="#2d1c3a" strokeWidth="0.7" />
                <text
                  x="270"
                  y="291"
                  fill="#2d1c3a"
                  fontSize="6"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.8"
                >
                  PROTECTION
                </text>
                <text
                  x="270"
                  y="300"
                  fill="#442a54"
                  fontSize="5.5"
                  fontWeight="700"
                  fontFamily="sans-serif"
                >
                  CICA + Niacinamide
                </text>

                {/* Net Weight */}
                <text
                  x="270"
                  y="330"
                  fill="#442a54"
                  fontSize="5.5"
                  fontWeight="600"
                  fontFamily="monospace"
                  opacity="0.85"
                >
                  Net Wt. 30g / 1.06 oz.
                </text>
              </g>
            </g>
          </svg>
        </div>
      ) : (
        /* RENDER ORANGE: EXACT 1:1 STUDIO VISUAL OF BOX & TUBE ON WHITE BACKGROUND */
        <div className="relative w-full h-full flex items-center justify-center p-2">
          <svg
            viewBox="0 0 400 450"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full max-h-full drop-shadow-sm object-contain"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Box Gradient: Cream Peach */}
              <linearGradient id="orangeBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="40%" stopColor="#FFF7F0" />
                <stop offset="85%" stopColor="#FDF0E4" />
                <stop offset="100%" stopColor="#FCEAE0" />
              </linearGradient>

              {/* Box Shadow */}
              <filter id="orangeBoxShadow" x="-20%" y="-10%" width="140%" height="130%">
                <feDropShadow dx="-6" dy="12" stdDeviation="10" floodColor="#3d1d06" floodOpacity="0.1" />
              </filter>

              {/* Tube Body Gradient: Peach / Apricot Cream */}
              <linearGradient id="orangeTubeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF9F4" />
                <stop offset="25%" stopColor="#FFF2E7" />
                <stop offset="70%" stopColor="#FEEADB" />
                <stop offset="100%" stopColor="#FDE1CE" />
              </linearGradient>

              {/* Tube 3D Curvature Highlight */}
              <linearGradient id="orangeTubeCurvature" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.12" />
                <stop offset="12%" stopColor="#ffffff" stopOpacity="0.6" />
                <stop offset="32%" stopColor="#ffffff" stopOpacity="0.0" />
                <stop offset="80%" stopColor="#ffffff" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
              </linearGradient>

              {/* Tube Cap: Vibrant Orange Gloss */}
              <linearGradient id="orangeCapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E24B0C" />
                <stop offset="30%" stopColor="#FF702E" />
                <stop offset="70%" stopColor="#F05A17" />
                <stop offset="100%" stopColor="#C93B00" />
              </linearGradient>

              {/* Tube Crimp Gradient */}
              <linearGradient id="orangeCrimpGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E6C8B5" />
                <stop offset="50%" stopColor="#FFF0E3" />
                <stop offset="100%" stopColor="#E6C8B5" />
              </linearGradient>
            </defs>

            {/* Floor Soft Shadows */}
            <ellipse cx="140" cy="420" rx="45" ry="8" fill="#3d1d06" fillOpacity="0.07" />
            <ellipse cx="270" cy="425" rx="38" ry="7" fill="#3d1d06" fillOpacity="0.1" />

            {/* ======================================================== */}
            {/* 1. PACKAGING BOX (LEFT SIDE)                             */}
            {/* ======================================================== */}
            <g filter="url(#orangeBoxShadow)">
              {/* Box Main Body */}
              <rect x="95" y="45" width="90" height="365" rx="3" fill="url(#orangeBoxGrad)" />
              {/* Highlights */}
              <line x1="95" y1="46" x2="185" y2="46" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.8" />
              <line x1="96" y1="46" x2="96" y2="410" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.5" />

              {/* Watercolor Accent at Bottom of Box */}
              <g opacity="0.9">
                <path
                  d="M95 385 Q115 370 135 382 T175 375 T185 390 L185 410 L95 410 Z"
                  fill="#F8A773"
                  opacity="0.6"
                />
                <path
                  d="M95 392 Q120 378 145 390 T185 382 L185 410 L95 410 Z"
                  fill="#ED7A38"
                  opacity="0.75"
                />
                <path
                  d="M95 400 Q130 388 160 398 T185 392 L185 410 L95 410 Z"
                  fill="#DE5D1D"
                />
              </g>

              {/* Box Typography Group */}
              <g id="orange-box-typography" textAnchor="middle">
                {/* Brand Logo & Name */}
                <path
                  d="M138 135 C136 128 141 123 146 125 C145 131 141 135 138 135 Z"
                  fill="#1C1815"
                />
                <text
                  x="140"
                  y="156"
                  fill="#1C1815"
                  fontSize="17"
                  fontWeight="900"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="2.5"
                >
                  VAYRA
                </text>

                {/* Subtitle */}
                <text
                  x="140"
                  y="180"
                  fill="#2A2420"
                  fontSize="7.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1.2"
                >
                  LIGHTWEIGHT
                </text>
                <text
                  x="140"
                  y="191"
                  fill="#2A2420"
                  fontSize="7.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1.2"
                >
                  SUN SERUM
                </text>

                {/* SPF Block */}
                <text
                  x="140"
                  y="214"
                  fill="#E65100"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.8"
                >
                  SPF
                </text>
                <text
                  x="140"
                  y="238"
                  fill="#E65100"
                  fontSize="24"
                  fontWeight="900"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="-0.5"
                >
                  50
                </text>
                <text
                  x="140"
                  y="251"
                  fill="#E65100"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1"
                >
                  PA+++
                </text>

                {/* Sunburst Illustration on Box */}
                <g id="box-sunburst">
                  {/* Sun base */}
                  <path d="M124 290 A 16 16 0 0 1 156 290 Z" fill="#E65100" />
                  <line x1="102" y1="290" x2="178" y2="290" stroke="#E65100" strokeWidth="1.2" />
                  {/* Radiant Rays & Dots */}
                  <line x1="140" y1="270" x2="140" y2="256" stroke="#E65100" strokeWidth="1" />
                  <circle cx="140" cy="254" r="1" fill="#E65100" />
                  
                  <line x1="130" y1="272" x2="123" y2="258" stroke="#E65100" strokeWidth="1" />
                  <circle cx="122" cy="256" r="1" fill="#E65100" />
                  
                  <line x1="150" y1="272" x2="157" y2="258" stroke="#E65100" strokeWidth="1" />
                  <circle cx="158" cy="256" r="1" fill="#E65100" />
                  
                  <line x1="121" y1="277" x2="110" y2="267" stroke="#E65100" strokeWidth="1" />
                  <circle cx="108" cy="265" r="1" fill="#E65100" />
                  
                  <line x1="159" y1="277" x2="170" y2="267" stroke="#E65100" strokeWidth="1" />
                  <circle cx="172" cy="265" r="1" fill="#E65100" />
                  
                  <line x1="115" y1="284" x2="104" y2="280" stroke="#E65100" strokeWidth="1" />
                  <circle cx="102" cy="279" r="1" fill="#E65100" />
                  
                  <line x1="165" y1="284" x2="176" y2="280" stroke="#E65100" strokeWidth="1" />
                  <circle cx="178" cy="279" r="1" fill="#E65100" />

                  {/* Inner small rays */}
                  <line x1="135" y1="271" x2="132" y2="263" stroke="#E65100" strokeWidth="0.8" />
                  <line x1="145" y1="271" x2="148" y2="263" stroke="#E65100" strokeWidth="0.8" />
                  <line x1="125" y1="274" x2="117" y2="267" stroke="#E65100" strokeWidth="0.8" />
                  <line x1="155" y1="274" x2="163" y2="267" stroke="#E65100" strokeWidth="0.8" />
                </g>

                {/* Broad Spectrum UVA/UVB Protection & Bullets */}
                <text
                  x="140"
                  y="310"
                  fill="#D84315"
                  fontSize="6.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  Broad Spectrum UVA/UVB
                </text>
                <text
                  x="140"
                  y="319"
                  fill="#D84315"
                  fontSize="6.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  Protection
                </text>
                <text
                  x="140"
                  y="330"
                  fill="#E65100"
                  fontSize="5.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  • Lightweight
                </text>
                <text
                  x="140"
                  y="338"
                  fill="#E65100"
                  fontSize="5.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  • Invisible Finish
                </text>

                {/* Net Weight */}
                <text
                  x="140"
                  y="360"
                  fill="#2A2420"
                  fontSize="5.5"
                  fontWeight="700"
                  fontFamily="monospace"
                  opacity="0.9"
                >
                  Net Wt. 30g / 1.06 oz.
                </text>
              </g>
            </g>

            {/* ======================================================== */}
            {/* 2. SQUEEZE TUBE (RIGHT SIDE)                             */}
            {/* ======================================================== */}
            <g>
              {/* Top Crimp */}
              <path
                d="M225 60 L315 60 L313 74 L227 74 Z"
                fill="url(#orangeCrimpGrad)"
                stroke="#D9B7A2"
                strokeWidth="0.5"
              />
              {/* Crimp Grooves */}
              <line x1="235" y1="60" x2="235" y2="74" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.5" />
              <line x1="245" y1="60" x2="245" y2="74" stroke="#8C5C38" strokeWidth="0.8" strokeOpacity="0.2" />
              <line x1="255" y1="60" x2="255" y2="74" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.5" />
              <line x1="265" y1="60" x2="265" y2="74" stroke="#8C5C38" strokeWidth="0.8" strokeOpacity="0.2" />
              <line x1="275" y1="60" x2="275" y2="74" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.5" />
              <line x1="285" y1="60" x2="285" y2="74" stroke="#8C5C38" strokeWidth="0.8" strokeOpacity="0.2" />
              <line x1="295" y1="60" x2="295" y2="74" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.5" />
              <line x1="305" y1="60" x2="305" y2="74" stroke="#8C5C38" strokeWidth="0.8" strokeOpacity="0.2" />

              {/* Main Tube Body Contour */}
              <path
                d="M227 74 Q232 230 242 360 L298 360 Q308 230 313 74 Z"
                fill="url(#orangeTubeGrad)"
              />
              {/* Tube 3D Specular / Curvature Lighting Overlay */}
              <path
                d="M227 74 Q232 230 242 360 L298 360 Q308 230 313 74 Z"
                fill="url(#orangeTubeCurvature)"
              />

              {/* Tube Screw Cap at Bottom (Vibrant Glossy Orange) */}
              <path
                d="M243 360 L297 360 L296 414 Q296 422 270 422 Q244 422 244 414 Z"
                fill="url(#orangeCapGrad)"
                stroke="#C93B00"
                strokeWidth="0.5"
              />
              {/* Cap Grip highlight */}
              <line x1="250" y1="362" x2="250" y2="416" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.3" />
              <line x1="260" y1="362" x2="260" y2="418" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.5" />
              <line x1="270" y1="362" x2="270" y2="418" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.3" />
              <line x1="280" y1="362" x2="280" y2="418" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.4" />
              <line x1="290" y1="362" x2="290" y2="416" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.3" />

              {/* Tube Printed Typography & Graphic Group */}
              <g id="orange-tube-typography" textAnchor="middle">
                {/* Leaf mark */}
                <path
                  d="M268 116 C266 109 271 104 276 106 C275 112 271 116 268 116 Z"
                  fill="#1C1815"
                />
                {/* Brand Name */}
                <text
                  x="270"
                  y="136"
                  fill="#1C1815"
                  fontSize="17"
                  fontWeight="900"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="2.5"
                >
                  VAYRA
                </text>

                {/* Subtitle */}
                <text
                  x="270"
                  y="160"
                  fill="#2A2420"
                  fontSize="7.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1.2"
                >
                  LIGHTWEIGHT
                </text>
                <text
                  x="270"
                  y="171"
                  fill="#2A2420"
                  fontSize="7.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1.2"
                >
                  SUN SERUM
                </text>

                {/* SPF 50 Block */}
                <text
                  x="270"
                  y="194"
                  fill="#E65100"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="0.8"
                >
                  SPF
                </text>
                <text
                  x="270"
                  y="218"
                  fill="#E65100"
                  fontSize="25"
                  fontWeight="900"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="-0.5"
                >
                  50
                </text>
                <text
                  x="270"
                  y="232"
                  fill="#E65100"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                  letterSpacing="1"
                >
                  PA+++
                </text>

                {/* Sunburst Illustration on Tube */}
                <g id="tube-sunburst">
                  <path d="M254 278 A 16 16 0 0 1 286 278 Z" fill="#E65100" />
                  <line x1="232" y1="278" x2="308" y2="278" stroke="#E65100" strokeWidth="1.2" />

                  {/* Rays and dots */}
                  <line x1="270" y1="258" x2="270" y2="244" stroke="#E65100" strokeWidth="1" />
                  <circle cx="270" cy="242" r="1" fill="#E65100" />

                  <line x1="260" y1="260" x2="253" y2="246" stroke="#E65100" strokeWidth="1" />
                  <circle cx="252" cy="244" r="1" fill="#E65100" />

                  <line x1="280" y1="260" x2="287" y2="246" stroke="#E65100" strokeWidth="1" />
                  <circle cx="288" cy="244" r="1" fill="#E65100" />

                  <line x1="251" y1="265" x2="240" y2="255" stroke="#E65100" strokeWidth="1" />
                  <circle cx="238" cy="253" r="1" fill="#E65100" />

                  <line x1="289" y1="265" x2="300" y2="255" stroke="#E65100" strokeWidth="1" />
                  <circle cx="302" cy="253" r="1" fill="#E65100" />

                  <line x1="245" y1="272" x2="234" y2="268" stroke="#E65100" strokeWidth="1" />
                  <circle cx="232" cy="267" r="1" fill="#E65100" />

                  <line x1="295" y1="272" x2="306" y2="268" stroke="#E65100" strokeWidth="1" />
                  <circle cx="308" cy="267" r="1" fill="#E65100" />

                  {/* Inner rays */}
                  <line x1="265" y1="259" x2="262" y2="251" stroke="#E65100" strokeWidth="0.8" />
                  <line x1="275" y1="259" x2="278" y2="251" stroke="#E65100" strokeWidth="0.8" />
                  <line x1="255" y1="262" x2="247" y2="255" stroke="#E65100" strokeWidth="0.8" />
                  <line x1="285" y1="262" x2="293" y2="255" stroke="#E65100" strokeWidth="0.8" />
                </g>

                {/* Broad Spectrum UVA/UVB Protection & Bullets */}
                <text
                  x="270"
                  y="298"
                  fill="#D84315"
                  fontSize="6.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  Broad Spectrum UVA/UVB
                </text>
                <text
                  x="270"
                  y="307"
                  fill="#D84315"
                  fontSize="6.5"
                  fontWeight="800"
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  Protection
                </text>
                <text
                  x="270"
                  y="318"
                  fill="#E65100"
                  fontSize="5.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  • Lightweight
                </text>
                <text
                  x="270"
                  y="326"
                  fill="#E65100"
                  fontSize="5.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  • Invisible Finish
                </text>

                {/* Net Weight */}
                <text
                  x="270"
                  y="348"
                  fill="#2A2420"
                  fontSize="5.5"
                  fontWeight="700"
                  fontFamily="monospace"
                  opacity="0.9"
                >
                  Net Wt. 30g / 1.06 oz.
                </text>
              </g>
            </g>
          </svg>
        </div>
      )}
    </motion.div>
  );
};


