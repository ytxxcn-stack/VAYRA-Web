import { ProductVariant, QuizQuestion, FaqItem } from '../types';

export const BRAND_CONFIG = {
  name: 'VAYRA',
  fullName: 'VAYRA Thailand Official',
  slogan: 'นวัตกรรมกันแดดเซรั่มสูตรเพื่อคนไทย',
  enSlogan: 'Dermatologist-Grade Sun Protection for Tropical Skin',
  tiktokUrl: 'https://vt.tiktok.com/ZSVeQE5ue/',
  lineUrl: 'https://line.me/ti/p/TKdjE3d3Vf',
  email: 'vayraofficialmail@gmail.com',
  officialStoreText: 'สั่งซื้อผ่าน TikTok Shop ของแท้ 100%',
  consultLineText: 'ปรึกษาผู้เชี่ยวชาญผิวผ่าน LINE',
};

export const ORANGE_PRODUCT: ProductVariant = {
  id: 'orange',
  code: 'LIGHTWEIGHT-ORANGE',
  name: 'VAYRA Lightweight Sun Serum',
  thaiName: 'เซรั่มกันแดดเนื้อบางเบา สูตรเบาสบายผิวทุกวัน',
  subtitle: 'SPF 50 PA+++ Broad Spectrum Protection',
  tagline: 'เบาสบายดุจน้ำ ซึมไว ไม่เหนอะหนะ สบายผิวตลอดวัน',
  category: 'Daily Comfort & Hydration',
  accentColor: '#F97316', // Orange-500
  lightBg: '#FFF7ED',    // Orange-50
  borderColor: '#FED7AA',// Orange-200
  badgeColor: 'bg-orange-500 text-white',
  pillBg: 'bg-orange-100 text-orange-800',
  spf: 'SPF 50 PA+++',
  netWeight: '30g / 1.06 oz.',
  texture: 'เนื้อสัมผัสแบบ Watery-Serum บางเบาพิเศษ ซึมซาบสู่ผิวใน 3 วินาที',
  finish: 'Invisible Natural Finish ไม่วอก ไม่เป็นคราบขาว ไม่ทิ้งความมัน',
  suitableFor: [
    'ผู้ที่ต้องการกันแดดทาทุกวัน (Daily Use)',
    'คนที่ไม่ชอบความเหนอะหนะ หน้ามันง่าย หรือมีเหงื่อออกตลอดวัน',
    'ผู้ชายหรือคนชอบลุคหน้าสด สบายผิวเป็นธรรมชาติ',
    'ผู้ทำกิจกรรมกลางแจ้ง หรือเผชิญแดดจัดในเมืองไทย',
    'ผิวแพ้ง่าย ผิวแห้งขาดน้ำที่ต้องการความชุ่มชื้น'
  ],
  keyFeatures: [
    'เนื้อเซรั่มบางเบา ซึมเร็ว ไม่เหนียวเหนอะหนะตลอดวัน',
    'ไม่วอก ไม่เทา ไม่ลอย กลืนเข้ากับทุกเฉดสีผิวคนไทย',
    'เสริมเกราะป้องกันผิวด้วย Centella Asiatica & Pro-Vitamin B5',
    'กักเก็บความชุ่มชื้นยาวนานด้วย Hyaluronic Acid & Niacinamide',
    'ผ่านการทดสอบ Dermatologically Tested สูตรอ่อนโยนพิเศษ'
  ],
  freeOf: [
    '0% Fragrance (ไร้น้ำหอม)',
    '0% Alcohol (ไร้แอลกอฮอล์)',
    '0% Paraben (ไร้พาราเบน)',
    '0% Heavy Silicone (ไร้ซิลิโคนหนัก)',
    '0% Mineral Oil (ไร้น้ำมันแร่)'
  ],
  ingredients: [
    {
      name: 'Centella Asiatica (ใบบัวบก)',
      thaiName: 'สารสกัดใบบัวบกเข้มข้น',
      description: 'ปลอบประโลมผิวจากความร้อนและรังสี UV ลดอาการแดงระคายเคือง เสริมความแข็งแรงให้เกราะปราการผิว',
      benefit: 'ลดการระคายเคือง & เสริมเกราะผิว',
      category: 'soothing',
      icon: 'ShieldCheck'
    },
    {
      name: 'Panthenol (Pro-Vitamin B5) & Bisabolol',
      thaiName: 'แพนทีนอล + บิซาโบโลล',
      description: 'ฟื้นฟูความชุ่มชื้นระดับลึก ลดความแห้งกร้านจากการเผชิญแดด พร้อมลดการอักเสบของผิวอย่างอ่อนโยน',
      benefit: 'เติมความชุ่มชื้น & ล็อคน้ำใต้ผิว',
      category: 'barrier',
      icon: 'Droplets'
    },
    {
      name: 'Green Tea Extract (ชาเขียว)',
      thaiName: 'สารสกัดใบชาเขียวธรรมชาติ',
      description: 'อุดมด้วยสารต้านอนุมูลอิสระประสิทธิภาพสูง ปกป้องผิวจากการทำร้ายของมลภาวะและรังสี UV',
      benefit: 'ต้านอนุมูลอิสระ & ชะลอริ้วรอยจากแดด',
      category: 'antioxidant',
      icon: 'Sparkles'
    },
    {
      name: 'Oat Kernel Extract (สารสกัดข้าวโอ๊ต)',
      thaiName: 'สารสกัดข้าวโอ๊ตบริสุทธิ์',
      description: 'ช่วยสร้างชั้นฟิล์มปกป้องผิวตามธรรมชาติ นุ่มเนียน อ่อนโยนต่อผิวบอบบางแพ้ง่าย',
      benefit: 'ปลอบประโลม & ผิวนุ่มละมุน',
      category: 'soothing',
      icon: 'HeartHandshake'
    },
    {
      name: 'Niacinamide & Hyaluronic Acid',
      thaiName: 'ไนอะซินาไมด์ + ไฮยาลูรอน',
      description: 'ปรับสมดุลความมัน เติมน้ำให้ผิวดูอิ่มฟู พร้อมช่วยให้ผิวดูกระจ่างใสสุขภาพดีอย่างเป็นธรรมชาติ',
      benefit: 'ผิวกระจ่างใส & อิ่มน้ำตลอดวัน',
      category: 'brightening',
      icon: 'Sun'
    }
  ],
  idealMoments: [
    'เช้าวันทำงานหรือวันพักผ่อนที่ต้องการความเบาสบาย',
    'การออกกำลังกาย เล่นกีฬา หรือกิจกรรมกลางแจ้งที่มีเหงื่อออก',
    'การทาซ้ำระหว่างวันโดยไม่รบกวนผิว'
  ],
  image: '/orange-sunscreen.jpg',
  tiktokUrl: BRAND_CONFIG.tiktokUrl,
  lineUrl: BRAND_CONFIG.lineUrl
};

export const PURPLE_PRODUCT: ProductVariant = {
  id: 'purple',
  code: 'INVISIBLE-PURPLE',
  name: 'VAYRA Invisible UV Serum (Makeup Base)',
  thaiName: 'เซรั่มกันแดดเนื้อบางเบา สบายผิว ไม่ทิ้งคราบ (เมคอัพเบส)',
  subtitle: 'SPF 50 PA+++ CICA + Niacinamide Formula',
  tagline: 'เซรั่มกันแดดเนื้อบางเบา สบายผิว ไม่ทิ้งคราบ เป็นเมคอัพเบส ช่วยให้เมคอัพติดทน',
  category: 'Makeup Base & Everyday Protection',
  accentColor: '#8B5CF6', // Purple-500 / Violet
  lightBg: '#FAF5FF',    // Purple-50
  borderColor: '#DDD6FE',// Purple-200
  badgeColor: 'bg-purple-600 text-white',
  pillBg: 'bg-purple-100 text-purple-800',
  spf: 'SPF 50 PA+++',
  netWeight: '30g / 1.06 oz.',
  texture: 'เนื้อเซรั่มบางเบา เกลี่ยง่าย ซึมไว ไม่เหนียวเหนอะหนะ สบายผิวทุกสัมผัส',
  finish: 'ผิวดูใสเป็นธรรมชาติ ไม่วอก ไม่เทา ไม่ทิ้งคราบขาวหรือคราบเทา พร้อมล็อกเมคอัพให้ติดทน',
  suitableFor: [
    'ผู้ที่ต้องการกันแดดเนื้อบางเบา สบายผิว ไม่ทิ้งคราบ',
    'คนที่ชอบแต่งหน้า (ช่วยเป็นเมคอัพเบสให้เครื่องสำอางติดทน ไม่เป็นคราบ)',
    'คนที่ไม่ชอบกันแดดวอก เทา หรือทิ้งคราบขาวบนใบหน้า',
    'ผิวแพ้ง่าย ผิวเป็นสิวที่ต้องการ CICA + Niacinamide ฟื้นบำรุง',
    'ใช้ได้ทุกวัน เหมาะกับทุกสภาพผิวและทุกสภาพอากาศ'
  ],
  keyFeatures: [
    'เนื้อเซรั่มบางเบา เกลี่ยง่าย ซึมไว ไม่เหนียวเหนอะหนะ',
    'ไม่วอก ไม่เทา ไม่ทิ้งคราบขาวหรือคราบเทา',
    'สบายผิวทุกสัมผัส ผิวดูนุ่ม ชุ่มชื้น ไม่หนักหน้า',
    'เป็นเมคอัพเบสได้ ช่วยให้เมคอัพติดทน ไม่เป็นคราบ',
    'ใช้ได้ทุกวัน อ่อนโยน เหมาะกับทุกสภาพผิว',
    'หัวหลอดปลายแหลม ควบคุมปริมาณได้ง่าย พกพาสะดวก'
  ],
  freeOf: [
    '0% Fragrance (ไร้น้ำหอม)',
    '0% Alcohol (ไร้แอลกอฮอล์)',
    '0% Paraben (ไร้พาราเบน)',
    '0% Heavy Silicone (ไม่เคลือบผิวหนา)',
    '0% Pore-Clogging Oils (ไร้น้ำมันอุดตัน)'
  ],
  ingredients: [
    {
      name: 'Centella Asiatica (CICA)',
      thaiName: 'สารสกัดใบบัวบกมาตรฐานสูง',
      description: 'ลดอาการอักเสบของผิวที่เป็นสิวและระคายเคือง เสริมสร้างความแข็งแรงของชั้นเซลล์ผิว',
      benefit: 'สยบสิว & ลดรอยแดง',
      category: 'soothing',
      icon: 'ShieldCheck'
    },
    {
      name: 'Niacinamide (Vitamin B3)',
      thaiName: 'วิตามินบี 3 บริสุทธิ์',
      description: 'ช่วยกระชับรูขุมขน ควบคุมความมันส่วนเกิน และลดเลือนรอยดำรอยแดงจากสิวให้ดูจางลง',
      benefit: 'คุมมัน & รูขุมขนดูเบลอเรียบเนียน',
      category: 'brightening',
      icon: 'Sparkles'
    },
    {
      name: 'Magnolia Bark Extract',
      thaiName: 'สารสกัดเปลือกแมกโนเลีย',
      description: 'ต้านการอักเสบและยับยั้งเชื้อแบคทีเรียสาเหตุของสิว ปกป้องผิวจากปัจจัยกระตุ้นภายนอก',
      benefit: 'ลดสาเหตุการเกิดสิว & ปลอบประโลม',
      category: 'barrier',
      icon: 'Flower2'
    },
    {
      name: 'Feverfew / Chamomile Extract',
      thaiName: 'สารสกัดดอกฟีเวอร์ฟิวและคาโมมายล์',
      description: 'ช่วยลดความตึงเครียดของผิวจากแสงแดดและความร้อน ลดอาการแพ้แสบแดงอย่างมีประสิทธิภาพ',
      benefit: 'ลดการแสบแดงจากความร้อนแดด',
      category: 'soothing',
      icon: 'SunDim'
    },
    {
      name: 'Green Tea & Oat Extract',
      thaiName: 'ชาเขียว + สารสกัดข้าวโอ๊ต',
      description: 'คู่หูสารต้านอนุมูลอิสระจากธรรมชาติ ปกป้องผิวจากแสงสีฟ้าและมลภาวะในเมือง',
      benefit: 'เกราะป้องกันมลภาวะ & แสงสีฟ้า',
      category: 'antioxidant',
      icon: 'Leaf'
    }
  ],
  idealMoments: [
    'ก่อนลงขั้นตอนเมคอัพ รองพื้น หรือคุชชั่นทุกเช้า',
    'วันทำงานที่ต้องเผชิญแสงไฟ แสงจอคอมพิวเตอร์ และมือถือ',
    'ช่วงที่ผิวมีสิวหรือระคายเคือง แต่ยังต้องการความเรียบเนียน'
  ],
  image: '/purple-sunscreen.jpg',
  tiktokUrl: BRAND_CONFIG.tiktokUrl,
  lineUrl: BRAND_CONFIG.lineUrl
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'คุณมีกิจวัตรการแต่งหน้าหรือดูแลผิวในแต่ละวันอย่างไร?',
    subtext: 'เพื่อเลือกเนื้อสัมผัสที่ตอบโจทย์ขั้นตอนในชีวิตประจำวันของคุณมากที่สุด',
    options: [
      {
        label: 'เน้นลุคธรรมชาติ ทาครีมแล้วออกจากบ้านเลย หรือชอบหน้าสดสบายผิว',
        description: 'ไม่ชอบความรู้สึกมีอะไรเคลือบผิว อยากได้ความเบาดุจน้ำ',
        preference: 'orange'
      },
      {
        label: 'แต่งหน้าเป็นประจำ ลงรองพื้น คุชชั่น หรือแป้งพัฟทุกวัน',
        description: 'ต้องการกันแดดที่ทำหน้าที่เป็นเบส ช่วยให้เมคอัพติดทน ไม่เป็นคราบ',
        preference: 'purple'
      },
      {
        label: 'สลับกัน บางวันแต่งหน้าเบาๆ บางวันหน้าสดออกไปข้างนอก',
        description: 'อยากได้ความยืดหยุ่นที่เหมาะกับทุกสถานการณ์',
        preference: 'both'
      }
    ]
  },
  {
    id: 2,
    question: 'สภาพผิวและความกังวลหลักของผิวคุณคืออะไร?',
    subtext: 'เพื่อแมตช์สารสกัดที่ช่วยดูแลปัญหาผิวของคุณได้อย่างตรงจุด',
    options: [
      {
        label: 'ผิวมันง่าย ขาดน้ำ หรือต้องการความสดชื่นไม่เหนอะหนะ',
        description: 'เน้นการเติมความชุ่มชื้นที่ซึมไว ไม่ทำให้หน้าเยิ้มระหว่างวัน',
        preference: 'orange'
      },
      {
        label: 'ผิวเป็นสิวง่าย มีรูขุมขนกว้าง หรือกังวลเรื่องการอุดตันและคราบขุย',
        description: 'เน้นสูตร Non-Comedogenic ช่วยเบลอผิวและล็อกเมคอัพ',
        preference: 'purple'
      },
      {
        label: 'ผิวบอบบาง แพ้ง่าย แดงง่ายเมื่อโดนแดดและความร้อน',
        description: 'ต้องการสูตรอ่อนโยน 5-FREE และมี CICA ปลอบประโลม',
        preference: 'both'
      }
    ]
  },
  {
    id: 3,
    question: 'สภาพแวดล้อมและกิจกรรมที่คุณทำบ่อยที่สุดในแต่ละวัน?',
    subtext: 'ช่วยประเมินการเผชิญรังสีและสภาวะแวดล้อม',
    options: [
      {
        label: 'ทำงานกลางแจ้ง เดินทางบ่อย ออกกำลังกาย มีเหงื่อออกตลอดวัน',
        description: 'ต้องการกันแดดสูตรบางเบา ไม่ไหลเยิ้มเข้าตา',
        preference: 'orange'
      },
      {
        label: 'นั่งทำงานในออฟฟิศ อยู่หน้าจอคอมพิวเตอร์และมือถือเป็นเวลานาน',
        description: 'ต้องการการปกป้องทั้งรังสี UV และ Blue Light แสงสีฟ้า',
        preference: 'purple'
      },
      {
        label: 'มีทั้งอยู่ในห้องแอร์และต้องออกไปเผชิญแดดร้อนชื้นภายนอก',
        description: 'ต้องการการปกป้องระดับสูงสุด SPF50 PA+++ แบบครอบคลุม',
        preference: 'both'
      }
    ]
  },
  {
    id: 4,
    question: 'ปัญหาผิวช่วงบ่ายที่คุณพบบ่อยที่สุดคืออะไร?',
    subtext: 'เพื่อเลือกสูตรที่ช่วยคงสภาพผิวให้ดูสดใสตลอดวัน',
    options: [
      {
        label: 'ผิวดูหมองคล้ำจากความร้อน เหงื่อออก หรือรู้สึกแห้งตึงขาดน้ำ',
        description: 'ต้องการการฟื้นบำรุงด้วย Vitamin B5 & Bisabolol ปลอบประโลมผิว',
        preference: 'orange'
      },
      {
        label: 'เมคอัพเยิ้มหลุด รูขุมขนกว้างขึ้น หรือหน้ามันเยิ้มช่วง T-Zone',
        description: 'ต้องการพลัง Niacinamide + CICA ช่วยคุมมัน 12 ชั่วโมงและล็อกผิวเนียน',
        preference: 'purple'
      },
      {
        label: 'ผิวล้าและแสบแดงง่าย ต้องการความสบายผิวแบบองค์รวม',
        description: 'ต้องการการดูแลที่ครบทั้งลดความมันและเติมน้ำให้เกราะป้องกันผิว',
        preference: 'both'
      }
    ]
  },
  {
    id: 5,
    question: 'คุณชอบสัมผัสของเนื้อกันแดดแบบไหนมากที่สุด?',
    subtext: 'เพื่อความพึงพอใจสูงสุดในการทาทุกๆ วัน',
    options: [
      {
        label: 'เนื้อเซรั่มใส ซึมเร็วใน 3 วินาที เสมือนไม่ได้ทาอะไรลงบนผิว',
        description: 'เน้นความสดชื่น เบาสบาย ไม่ทิ้งคราบขาว 100%',
        preference: 'orange'
      },
      {
        label: 'เนื้อสัมผัสเบลอผิว นุ่มลื่น ปรับผิวให้เนียนเรียบดุจไพรเมอร์',
        description: 'ช่วยเตรียมผิวก่อนลงเมคอัพ ผิวดูผ่องเรียบเนียน',
        preference: 'purple'
      },
      {
        label: 'ชอบทั้งสองแบบขึ้นอยู่กับลุคและการแต่งตัวในแต่ละวัน',
        description: 'วันธรรมดาใช้แบบน้ำ วันทำงาน/ออกงานใช้แบบเบส',
        preference: 'both'
      }
    ]
  },
  {
    id: 6,
    question: 'ความถี่ในการทากันแดดหรือเติมระหว่างวันของคุณเป็นอย่างไร?',
    subtext: 'เพื่อการใช้งานที่สะดวกและตอบโจทย์ไลฟ์สไตล์',
    options: [
      {
        label: 'ทาตอนเช้า และชอบทาซ้ำได้ง่ายๆ สบายๆ ไม่เป็นคราบ',
        description: 'สูตรซึมไว เหมาะกับการเติมทับผิวตลอดทั้งวัน',
        preference: 'orange'
      },
      {
        label: 'ทาครั้งเดียวตอนเช้า และต้องการการคุมมันติดทนยาวนานทั้งวัน',
        description: 'เน้นประสิทธิภาพล็อกเมคอัพและคุมมันให้อยู่หมัด',
        preference: 'purple'
      },
      {
        label: 'อยากพกติดกระเป๋าเพื่อการดูแลผิวแบบจัดเต็มทุกสถานการณ์',
        description: 'มีทั้ง 2 สูตรเพื่อความมั่นใจ 100%',
        preference: 'both'
      }
    ]
  }
];

export const COMPARISON_DATA = [
  {
    feature: 'ชื่อสูตร',
    orange: 'VAYRA Lightweight Sun Serum',
    purple: 'VAYRA Invisible UV Serum (Makeup Base)',
  },
  {
    feature: 'การปกป้องรังสี',
    orange: 'SPF 50 PA+++ (Broad Spectrum UVA/UVB)',
    purple: 'SPF 50 PA+++ (UVA / UVB / Blue Light)',
  },
  {
    feature: 'เนื้อสัมผัส (Texture)',
    orange: 'Watery-Serum บางเบาดุจน้ำ ซึมใน 3 วินาที',
    purple: 'Velvet-Primer Serum เนียนนุ่ม เกลี่ยง่าย',
  },
  {
    feature: 'ฟินิชผิว (Finish)',
    orange: 'Natural Invisible (สดชื่น ดูเป็นธรรมชาติ)',
    purple: 'Primer Smoothing (เบลอรูขุมขน ผิวเรียบเนียน)',
  },
  {
    feature: 'คุณสมบัติเมคอัพเบส',
    orange: 'แต่งหน้าทับได้ดี ไม่กวนเมคอัพ',
    purple: 'เป็นเมคอัพเบสในตัว เมคอัพติดทน ไม่เป็นคราบ ไม่ขุย',
  },
  {
    feature: 'สารสกัดเด่น (Key Actives)',
    orange: 'Centella + Panthenol B5 + Bisabolol + ชาเขียว',
    purple: 'CICA + Niacinamide + เปลือกแมกโนเลีย + คาโมมายล์',
  },
  {
    feature: 'การไม่อุดตัน (Non-Comedogenic)',
    orange: 'สูตรบางเบาพิเศษ ไม่อุดตันรูขุมขน',
    purple: 'Non-Comedogenic ป้องกันสิวอุดตันสำหรับคนแต่งหน้า',
  },
  {
    feature: 'เหมาะสำหรับ',
    orange: 'ทุกวัน, ผู้ชาย, กิจกรรมกลางแจ้ง, ผิวขาดน้ำ',
    purple: 'คนแต่งหน้า, ผิวเป็นสิวง่าย, ทำงานหน้าจอคอม',
  },
  {
    feature: 'ระดับความปลอดภัย',
    orange: '5-FREE (ไร้น้ำหอม/แอลกอฮอล์/พาราเบน)',
    purple: '5-FREE (ไร้น้ำหอม/แอลกอฮอล์/พาราเบน)',
  },
  {
    feature: 'ปริมาณสุทธิ',
    orange: '30 กรัม / 1.06 oz.',
    purple: '30 กรัม / 1.06 oz.',
  }
];

export const HOW_TO_USE_STEPS = [
  {
    step: '01',
    title: 'บีบปริมาณที่เหมาะสม',
    subtitle: 'เหรียญสิบ หรือ 2 ข้อนิ้ว',
    description: 'บีบเนื้อเซรั่มกันแดด VAYRA ในปริมาณ 2 ข้อนิ้วมือ หรือเทียบเท่าขนาดเหรียญสิบ เพื่อการปกป้องรังสี UV ได้เต็มประสิทธิภาพตามมาตรฐาน SPF 50',
    tip: 'หัวดรอปแคปแบบเรียว ช่วยให้กะปริมาณได้พอดี ไม่เลอะเทอะ'
  },
  {
    step: '02',
    title: 'เกลี่ยเบาๆ ทั่วใบหน้าและลำคอ',
    subtitle: 'ซึมซาบสู่ผิวใน 3 วินาที',
    description: 'แต้ม 5 จุดทั่วใบหน้า แล้วเกลี่ยให้ทั่วถึงรวมถึงบริเวณลำคอและหลังใบหู เนื้อเซรั่มจะซึมซาบเข้าสู่ผิวอย่างรวดเร็ว โดยไม่ทิ้งคราบขาวหรือความเหนอะ',
    tip: 'สำหรับสูตรสีม่วง สามารถลงเมคอัพ รองพื้น หรือแป้งต่อได้ทันที'
  },
  {
    step: '03',
    title: 'ปกป้องยาวนาน มั่นใจตลอดวัน',
    subtitle: 'ทาก่อนออกแดด 15 นาที',
    description: 'ควรทาก่อนออกสู่แสงแดดประมาณ 15 นาที และหากทำกิจกรรมกลางแจ้งที่มีเหงื่อออกมาก สามารถทาซ้ำได้ทุก 2-3 ชั่วโมงโดยไม่เป็นคราบ',
    tip: 'ทาทับเมคอัพระหว่างวันได้อย่างแนบเนียน ไม่ทำให้หน้าเป็นคราบ'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    category: 'การเลือกสูตร',
    question: 'ควรเลือกสูตรสีส้ม หรือ สีม่วง ดีกว่ากัน?',
    answer: 'หากคุณเน้นความเบาสบาย ทาทุกวัน หน้าสด หรือมีเหงื่อเยอะ แนะนำ "สูตรสีส้ม (Lightweight Sun Serum)" ส่วนถ้าคุณแต่งหน้าเป็นประจำ ต้องการล็อกเมคอัพไม่ให้เยิ้มเป็นคราบ มีปัญหารูขุมขน หรือผิวเป็นสิวง่าย แนะนำ "สูตรสีม่วง (Invisible UV Serum Makeup Base)" หรือสามารถใช้คู่กันได้ตามโอกาสครับ'
  },
  {
    category: 'สภาพผิว',
    question: 'ผิวแพ้ง่ายและเป็นสิวใช้ได้ไหม?',
    answer: 'ใช้ได้อย่างปลอดภัยแน่นอน ทั้ง 2 สูตรผ่านการทดสอบ Dermatologically Tested ปราศจาก 5 สารระคายเคือง (ไม่มีน้ำหอม แอลกอฮอล์ พาราเบน ซิลิโคนหนัก และน้ำมันแร่) โดยสูตรสีม่วงยังมีคุณสมบัติ Non-Comedogenic ช่วยป้องกันการอุดตันของรูขุมขนโดยเฉพาะ'
  },
  {
    category: 'การแต่งหน้า',
    question: 'ทาแล้วจะทำให้หน้าวอก หน้าเทา หรือแต่งหน้าเป็นขุยไหม?',
    answer: 'ไม่วอกและไม่เทา 100% เนื้อเซรั่มกลืนเข้ากับทุกเฉดสีผิวคนไทย และสูตรสีม่วงถูกคิดค้นมาเป็นพิเศษเพื่อเป็น Makeup Base จึงช่วยให้รองพื้นเกาะผิวได้ดียิ่งขึ้น หมดปัญหาครีมกันแดดหลุดเป็นขุยหรือตกร่อง'
  },
  {
    category: 'การปกป้อง',
    question: 'ปกป้องแสงสีฟ้า (Blue Light) จากหน้าจอได้จริงหรือไม่?',
    answer: 'สูตรสีม่วง Invisible UV Serum มีสารสกัด Magnolia Bark, Feverfew และ Green Tea ที่ช่วยเสริมชั้นการปกป้องผิวจาก High Energy Visible Light (Blue Light) ที่เกิดจากจอมือถือและคอมพิวเตอร์อย่างมีประสิทธิภาพ'
  },
  {
    category: 'การจัดส่งและสั่งซื้อ',
    question: 'สั่งซื้อช่องทางไหนได้ของแท้และได้รับโปรโมชั่นที่ดีที่สุด?',
    answer: 'สามารถสั่งซื้อได้โดยตรงผ่าน TikTok Shop ทางการของ VAYRA Thailand (มีคูปองส่วนลดและส่งฟรี) หรือทักสอบถาม/สั่งซื้อผ่าน LINE Official ได้ตลอด 24 ชั่วโมงครับ'
  }
];
