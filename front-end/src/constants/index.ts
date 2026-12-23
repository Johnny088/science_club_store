export const CATEGORIES = [
  'Роботи на колесах',
  'Роботи гусеничні',
  'Роботи крокуючі',
  'Роботи-маніпулятори',
  'Робо-платформи',
  'Міжплатні стійки',
  'Шестерні',
  'Колеса',
];

export type ProductBadge = 'new' | 'sale';

export type Product = {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  image?: string;
  rating: number;
  reviews: number;
  badge?: string;
  badgeType?: ProductBadge;
};

const loremTitle =
  'Lorem Ipsum is simply dummy text of the printing and typesetting industry';

export const NEW_ARRIVALS: Product[] = [
  {
    id: 1,
    title:
      'Keyestudio ESP32-CAM 2WD Camera Monitoring Car For ESP32 Robotic Kit',
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: 'NEW',
    badgeType: 'new',
  },
  {
    id: 2,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: 'NEW',
    badgeType: 'new',
  },
  {
    id: 3,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: 'NEW',
    badgeType: 'new',
  },
  {
    id: 4,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: 'NEW',
    badgeType: 'new',
  },
  {
    id: 5,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: 'NEW',
    badgeType: 'new',
  },
  {
    id: 6,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: 'NEW',
    badgeType: 'new',
  },
];

export const BEST_OFFERS: Product[] = [
  {
    id: 7,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: '-20%',
    badgeType: 'sale',
  },
  {
    id: 8,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: '-20%',
    badgeType: 'sale',
  },
  {
    id: 9,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: '-20%',
    badgeType: 'sale',
  },
  {
    id: 10,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: '-20%',
    badgeType: 'sale',
  },
  {
    id: 11,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: '-20%',
    badgeType: 'sale',
  },
  {
    id: 12,
    title: loremTitle,
    price: 1899,
    oldPrice: 1495,
    rating: 5,
    reviews: 30,
    badge: '-20%',
    badgeType: 'sale',
  },
];
