export type Lang = 'ar' | 'en';

export interface SpatialCard {
  icon: string;
  title: string;
  subtitle: string;
}

export interface Milestone {
  year: string;
  title: string;
}

export interface Strings {
  name: string;
  eyebrow: string;
  headlineA: string;
  headlineAccent: string;
  headlineB: string;
  bio: string;
  primaryCta: string;
  secondaryCta: string;
  headerCta: string;
  nav: { id: string; label: string }[];
  techLabel: string;
  tech: string[];
  cards: SpatialCard[];
  journeyTitle: string;
  milestones: Milestone[];
  musicTitle: string;
  musicTrack: string;
  scrollHint: string;
  contactTitle: string;
  contactText: string;
  whatsapp: string;
  aiChat: string;
  scrollTop: string;
}

export const STRINGS: Record<Lang, Strings> = {
  en: {
    name: 'Adam Nour',
    eyebrow: "Hello, I'm",
    headlineA: 'A Builder of',
    headlineAccent: 'Ideas',
    headlineB: '& Experiences.',
    bio: 'Creative developer crafting immersive web experiences with modern tech. I turn ideas into fast, beautiful products.',
    primaryCta: 'Explore My World',
    secondaryCta: 'View Projects',
    headerCta: "Let's Connect",
    nav: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'journey', label: 'Journey' },
      { id: 'contact', label: 'Contact' },
    ],
    techLabel: 'Tech I Work With',
    tech: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Framer Motion', 'MongoDB'],
    cards: [
      { icon: 'Palette', title: 'Creative UI', subtitle: 'Crafted pixel-perfect interfaces' },
      { icon: 'Zap', title: 'Fast Performance', subtitle: 'Optimized for instant loading' },
      { icon: 'Code2', title: 'Clean Code', subtitle: 'Maintainable scalable architecture' },
      { icon: 'Box', title: '3D Motion', subtitle: 'Immersive visual storytelling' },
      { icon: 'MonitorSmartphone', title: 'Responsive Design', subtitle: 'Perfect on every screen' },
      { icon: 'Search', title: 'SEO Ready', subtitle: 'Rank higher on Google' },
    ],
    journeyTitle: 'My Journey So Far',
    milestones: [
      { year: '2021', title: 'Started Web Journey' },
      { year: '2022', title: 'First Freelance Projects' },
      { year: '2023', title: 'Full-Stack Mastery' },
      { year: '2024', title: 'Creative Portfolio Launch' },
      { year: 'Future', title: 'Future Loading...' },
    ],
    musicTitle: 'Currently Vibing',
    musicTrack: 'Focus Mode — Lo-fi Beats',
    scrollHint: 'Scroll to explore',
    contactTitle: 'Lets build something great',
    contactText: 'Have an idea? Message me and I will reply fast.',
    whatsapp: 'WhatsApp',
    aiChat: 'AI Chat',
    scrollTop: 'Back to top',
  },
  ar: {
    name: 'آدم نور',
    eyebrow: 'مرحباً، أنا',
    headlineA: 'صانع',
    headlineAccent: 'أفكار',
    headlineB: 'وتجارب رقمية.',
    bio: 'مطور إبداعي أصمم تجارب ويب غامرة بتقنيات حديثة. أحوّل الأفكار إلى منتجات سريعة وجميلة.',
    primaryCta: 'استكشف عالمي',
    secondaryCta: 'تصفح المشاريع',
    headerCta: 'لنتواصل',
    nav: [
      { id: 'home', label: 'الرئيسية' },
      { id: 'about', label: 'عني' },
      { id: 'skills', label: 'المهارات' },
      { id: 'projects', label: 'المشاريع' },
      { id: 'journey', label: 'مسيرتي' },
      { id: 'contact', label: 'تواصل' },
    ],
    techLabel: 'التقنيات التي أعمل بها',
    tech: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Framer Motion', 'MongoDB'],
    cards: [
      { icon: 'Palette', title: 'واجهات إبداعية', subtitle: 'واجهات مصممة بدقة عالية' },
      { icon: 'Zap', title: 'أداء سريع', subtitle: 'تحميل فوري محسّن بذكاء' },
      { icon: 'Code2', title: 'كود نظيف', subtitle: 'بنية قابلة للتوسع' },
      { icon: 'Box', title: 'موشن ثلاثي الأبعاد', subtitle: 'سرد بصري غامر' },
      { icon: 'MonitorSmartphone', title: 'تصميم متجاوب', subtitle: 'مثالي لكل الشاشات' },
      { icon: 'Search', title: 'جاهز للسيو', subtitle: 'ترتيب أعلى بجوجل' },
    ],
    journeyTitle: 'مسيرتي حتى الآن',
    milestones: [
      { year: '2021', title: 'بداية رحلة الويب' },
      { year: '2022', title: 'أول مشاريع حرة' },
      { year: '2023', title: 'إتقان الفول ستاك' },
      { year: '2024', title: 'إطلاق بورتفوليو إبداعي' },
      { year: 'Future', title: 'المستقبل قيد التحميل...' },
    ],
    musicTitle: 'أستمع الآن',
    musicTrack: 'وضع التركيز — موسيقى هادئة',
    scrollHint: 'مرّر للاستكشاف',
    contactTitle: 'لنصنع شيئاً عظيماً',
    contactText: 'عندك فكرة؟ راسلني وسأرد عليك بسرعة.',
    whatsapp: 'واتساب',
    aiChat: 'مساعد ذكي',
    scrollTop: 'العودة للأعلى',
  },
};

export const WHATSAPP_LINK = 'https://wa.me/966500000000';
export const CONTACT_LINK = '#contact';
