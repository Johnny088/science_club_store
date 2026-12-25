import type { CategoryType } from '@/types';

export const CATEGORIES: CategoryType[] = [
  { id: 1, name: 'Роботи на колесах' },
  { id: 2, name: 'Роботи гусеничні' },
  { id: 3, name: 'Роботи крокуючі' },
  { id: 4, name: 'Роботи-маніпулятори' },
  { id: 5, name: 'Робо-платформи' },
  { id: 6, name: 'Міжплатні стійки' },
  { id: 7, name: 'Шестерні' },
  { id: 8, name: 'Колеса' },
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
  categoryId: number;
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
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
    categoryId: 1,
  },
];
