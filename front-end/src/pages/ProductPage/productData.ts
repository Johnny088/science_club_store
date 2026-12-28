import mainImage from '@/assets/products/ks4034-main.jpg';
import thumb1 from '@/assets/products/ks4034-1.jpg';
import thumb2 from '@/assets/products/ks4034-2.jpg';
import thumb3 from '@/assets/products/ks4034-3.jpg';
import thumb4 from '@/assets/products/ks4034-4.jpg';

export const PRODUCT = {
  title:
    'Keyestudio Micro bit 4WD Mecanum Robot Car V2.0 DIY Smart Kit With Microbit Board',
  code: 'KS4034',
  price: 1509,
  oldPrice: 1795,
  badge: '-20%',
  inStock: true,
  rating: 0,
  reviews: 0,
  categoryId: 1,
  categoryName: 'Роботи на колесах',
  shortName: 'Робот Microbit',
};

export type GalleryItem = {
  src: string;
  thumb: string;
  alt: string;
};

export const GALLERY: GalleryItem[] = [
  {
    src: mainImage,
    thumb: thumb1,
    alt: 'Keyestudio Micro:bit 4WD Mecanum Robot Car V2.0 з коробкою',
  },
  {
    src: thumb2,
    thumb: thumb2,
    alt: 'Робот Mecanum з чотирьох сторін',
  },
  {
    src: thumb3,
    thumb: thumb3,
    alt: 'Комплектація набору Keyestudio KS4034',
  },
  {
    src: thumb4,
    thumb: thumb4,
    alt: 'Схема підключення плати Keyestudio KS4034',
  },
];

export const DESCRIPTION_PARAGRAPHS = [
  'Keyestudio Micro:bit 4WD Mecanum Robot Car V2.0 — це розумний DIY-конструктор на базі micro:bit, який поєднує програмування, робототехніку та творчість. Робот оснащений чотирма моторами, колесами Меканум, ультразвуковим датчиком, сервоприводом, сенсорами руху по лінії, RGB-світлодіодами WS2812 та Bluetooth-керуванням.',
  'Завдяки колесам Меканум робот може рухатися в будь-якому напрямку, обертатися на місці та їздити боком. Збирайте модель за інструкцією, програмуйте її у MakeCode або за допомогою мови C та досліджуйте понад 20 цікавих проєктів.',
];

export const DESCRIPTION_FEATURES = [
  'Безліч периферійних інтерфейсів',
  'Програмування мовою C та у MakeCode',
  'Датчик перешкод і рух по лінії',
  'Керування через Bluetooth та пульт',
  'Понад 20 проєктів для навчання',
];

export type SpecRow = {
  label: string;
  value: string;
};

export type SpecSection = {
  title: string;
  rows: SpecRow[];
};

export const SPEC_SECTIONS: SpecSection[] = [
  {
    title: 'Основні характеристики',
    rows: [
      { label: 'Артикул', value: 'KS4034' },
      {
        label: 'Тип конструктора',
        value: 'Програмовані роботи (Microbit)',
      },
      {
        label: 'Тематика',
        value: 'Робототехніка та програмування',
      },
      { label: 'Кількість деталей', value: '45' },
      {
        label: 'Особливість',
        value: '4 в 1 (рух боком, Bluetooth, М-пульт, ультразвук)',
      },
      { label: 'Матеріал', value: 'Акрил, метал, електроніка' },
      { label: 'Країна-виробник', value: 'Китай' },
      {
        label: 'Електроживлення',
        value: '2× 18650 (немає у комплекті)',
      },
    ],
  },
  {
    title: 'Габарити',
    rows: [
      { label: 'Розмір пакунку', value: '7 × 15 × 20 см' },
      { label: 'Вага', value: '550 г' },
    ],
  },
  {
    title: 'Рекомендації',
    rows: [
      { label: 'Вік', value: '8 – 15 років' },
      { label: 'Стать', value: 'Для хлопчиків, Для дівчаток' },
    ],
  },
];
