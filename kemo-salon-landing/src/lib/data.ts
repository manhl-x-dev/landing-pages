export type Lang = 'ar' | 'en'

export type Review = {
  author: string
  date: string
  contribUrl: string
  text: string
}

export const PLACE = {
  name: 'Kemo Salon',
  phoneDisplay: '+971 50 675 0420',
  phoneHref: 'tel:+971506750420',
  address: "Al 'Iqlah st off Delma st Building #1, Abu Dhabi, UAE",
  category: 'Barber shop',
  rating: 4.7,
  reviewCount: 119,
  mapsUrl:
    'https://www.google.com/maps/place/?q=place_id:ChIJGa0OPFpnXj4RwWNJKVVyfSk',
  embedUrl:
    'https://maps.google.com/maps?q=place_id:ChIJGa0OPFpnXj4RwWNJKVVyfSk&output=embed',
} as const

export const WA_LINKS: Record<Lang, string> = {
  ar: 'https://wa.me/971506750420?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%AD%D8%AC%D8%B2%20%D9%85%D9%88%D8%B9%D8%AF%20%D9%81%D9%8A%20Kemo%20Salon',
  en: 'https://wa.me/971506750420?text=Hi%2C%20I%27d%20like%20to%20book%20at%20Kemo%20Salon',
}

export const REVIEWS: readonly Review[] = [
  {
    author: 'Adeel Shams',
    date: '2025-01-25',
    contribUrl:
      'https://www.google.com/maps/contrib/104129364640916087572?hl=en-US',
    text: "Kemo Salon is a great place for haircuts, styling, and grooming. The salon has a modern and comfortable setup, with skilled staff who take care of every detail. They use good-quality products and make sure every customer leaves happy. A perfect place to get your hair done. Arsalan is a very professional and experienced hairstylist, and his work is always perfect. It was great to meet him again after so many years. Due to Arsalan's busy schedule, it's important to book an appointment in advance. Highly recommended",
  },
  {
    author: 'AMQ',
    date: '2026-03-24',
    contribUrl:
      'https://www.google.com/maps/contrib/114039442978376212668?hl=en-US',
    text: "Amazing experience at Kemo Salon! The staff are very professional, friendly, and really know what they're doing. The place is clean, comfortable, and the service was top quality from start to finish. I left feeling fresh and confident. Highly recommend to anyone looking for great service!",
  },
  {
    author: 'Aii Shair',
    date: '2026-10-07',
    contribUrl:
      'https://www.google.com/maps/contrib/112910926849589740525?hl=en-US',
    text: 'Nice and clean place. And provided me the style i want.',
  },
  {
    author: 'Mohammad Moiz Haider',
    date: '2023-12-09',
    contribUrl:
      'https://www.google.com/maps/contrib/110059373039640209668?hl=en-US',
    text: "Kemo Salon isn't just a place for haircuts; they've become our family barbers. It's where everyone in our household goes for top-notch service. The friendly atmosphere and consistent, quality cuts make it a standout choice. They've truly earned their place as our go-to barbershop. The barbers were skilled and attentive, giving me the exact haircut I wanted. The atmosphere was welcoming, and the shop was impeccably clean. I would highly recommend this place to everyone.",
  },
  {
    author: 'DestAudi',
    date: '2023-06-11',
    contribUrl:
      'https://www.google.com/maps/contrib/101753013030185214106?hl=en-US',
    text: "I recently had the pleasure of visiting Kemo Salon, and I must say it was an incredible experience. The barber's skills were exceptional, and they provided outstanding service. I left with a fantastic haircut that exceeded my expectations. The friendly and welcoming atmosphere added to the overall positive experience. I highly recommend Kemo Salon for anyone looking for a top-notch grooming experience.",
  },
] as const
