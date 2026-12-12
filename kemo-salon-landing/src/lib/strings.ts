import type { Lang } from './data'

type Strings = {
  dir: 'rtl' | 'ltr'
  toggleLabel: string
  category: string
  heroTagline: string
  reviewsCountLabel: (count: number) => string
  whatsapp: string
  call: string
  directions: string
  galleryTitle: string
  galleryCaption: string
  mapTitle: string
  reviewsTitle: string
  viaGoogleMaps: string
  stickyWhatsapp: string
  footerCredit: string
  footerReviews: string
}

export const STRINGS: Record<Lang, Strings> = {
  ar: {
    dir: 'rtl',
    toggleLabel: 'EN',
    category: 'صالون حلاقة',
    heroTagline: 'حلاقة، تصفيف وعناية — منذ 2002',
    reviewsCountLabel: (count: number) => `${count} تقييم`,
    whatsapp: 'احجز عبر واتساب',
    call: 'اتصال',
    directions: 'الاتجاهات',
    galleryTitle: 'الصالون',
    galleryCaption: 'الصور من صفحة Google Maps — الشكر للمساهمين في خرائط Google',
    mapTitle: 'موقعنا',
    reviewsTitle: 'آراء عملائنا',
    viaGoogleMaps: 'عبر خرائط Google',
    stickyWhatsapp: 'احجز الآن',
    footerCredit: 'الصور من صفحة Google Maps — الشكر للمساهمين في خرائط Google',
    footerReviews: 'التقييمات من صفحة Google Maps',
  },
  en: {
    dir: 'ltr',
    toggleLabel: 'عربي',
    category: 'Barber shop',
    heroTagline: 'Haircuts, styling & grooming — since 2002',
    reviewsCountLabel: (count: number) => `${count} reviews`,
    whatsapp: 'Book on WhatsApp',
    call: 'Call',
    directions: 'Directions',
    galleryTitle: 'The salon',
    galleryCaption: 'Photos from the Google Maps listing — credit Google Maps contributors',
    mapTitle: 'Find us',
    reviewsTitle: 'What our clients say',
    viaGoogleMaps: 'via Google Maps',
    stickyWhatsapp: 'Book now',
    footerCredit: 'Photos from the Google Maps listing — credit Google Maps contributors',
    footerReviews: 'Reviews from the Google Maps listing',
  },
}
