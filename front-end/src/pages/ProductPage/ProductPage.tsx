import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import homeIcon from '@/assets/icons/category_hero_icon.svg';
import arrowIcon from '@/assets/icons/category_arrow.svg';
import { Icon } from '@/components/Icon';
import NovaPoshtaPicker from '@/components/NovaPoshtaPicker/NovaPoshtaPicker';
import type { NovaPoshtaSelection } from '@/components/NovaPoshtaPicker/NovaPoshtaPicker';
import { ProductSlider } from '@/components/ProductSlider/ProductSlider';
import { BEST_OFFERS } from '@/constants';
import {
  DESCRIPTION_FEATURES,
  DESCRIPTION_PARAGRAPHS,
  GALLERY,
  PRODUCT,
  SPEC_SECTIONS,
} from './productData';

type DetailTab = 'about' | 'characteristics' | 'reviews';

const TABS: { id: DetailTab; label: string }[] = [
  { id: 'about', label: 'Про товар' },
  { id: 'characteristics', label: 'Характеристики' },
  { id: 'reviews', label: 'Відгуки' },
];

const DELIVERY_OPTIONS = [
  {
    label: 'Відділення Нова Пошта',
    price: '129 грн',
    icon: 'novaPoshta',
  },
  {
    label: 'Поштомат Нова Пошта',
    price: '129 грн',
    icon: 'novaPoshta',
  },
  {
    label: 'Кур’єром',
    price: '159 грн',
    icon: 'novaPoshta',
  },
  {
    label: 'Відділення Укрпошта',
    price: '99 грн',
    icon: 'ukrposhta',
  },
] as const;

const formatPrice = (value: number) =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const formatPointLabel = (delivery: NovaPoshtaSelection) => {
  const { title, address } = delivery.point;
  const streetPart = address.split(',').slice(1).join(',').trim();
  if (streetPart && title.includes(streetPart)) return title;
  return `${title} — ${address}`;
};

const StarsRow = ({ size = 'md' }: { size?: 'sm' | 'md' }) => (
  <div className="flex items-center gap-1">
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, index) => (
        <Icon
          key={index}
          name="star"
          fill={index < Math.round(PRODUCT.rating) ? '#ffd23f' : '#ffffff'}
          className={size === 'sm' ? 'size-4' : 'size-5'}
        />
      ))}
    </div>
    <span className="ms-1 text-[16px] font-medium leading-none">
      {PRODUCT.reviews}
    </span>
    <Icon name="comment" className="ms-1 size-3.5" />
  </div>
);

const ProductSummaryCard = () => (
  <aside className="border-2 border-black bg-my-white p-5 shadow-[4px_4px_0_0_#000]">
    <div className="aspect-square w-full border border-black bg-my-white p-3">
      <img
        src={GALLERY[0].src}
        alt={PRODUCT.title}
        className="h-full w-full object-contain"
      />
    </div>
    <h3 className="mt-4 text-[19px] font-bold leading-snug">
      {PRODUCT.title}
    </h3>
    <p className="mt-3 text-[15px] leading-none text-[#8c8c8c] line-through">
      {formatPrice(PRODUCT.oldPrice)} ₴
    </p>
    <div className="mt-1.5 flex items-center justify-between gap-2">
      <span className="text-[20px] font-bold leading-none">
        {formatPrice(PRODUCT.price)} ₴
      </span>
      <StarsRow size="sm" />
    </div>
    <button
      type="button"
      className="mt-4 h-11 w-full border-2 border-black bg-my-dot-pink text-[16px] font-medium text-white shadow-[3px_3px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
    >
      Купити
    </button>
  </aside>
);

const SpecCard = () => (
  <div className="border-2 border-black bg-my-white p-6 text-[16px] leading-snug text-black">
    {SPEC_SECTIONS.map((section, sectionIndex) => (
      <div key={section.title} className={sectionIndex === 0 ? '' : 'mt-5'}>
        <h3 className="text-[18px] font-bold leading-none">{section.title}</h3>
        <dl className="mt-2">
          {section.rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[46%_1fr] gap-4 border-b border-black/10 py-3 last:border-b-0"
            >
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    ))}
  </div>
);

const AboutCard = () => (
  <div className="border-2 border-black bg-my-white p-6 text-[16px] leading-relaxed text-black">
    <h3 className="text-[20px] font-bold">Опис товару</h3>
    {DESCRIPTION_PARAGRAPHS.map((paragraph) => (
      <p key={paragraph.slice(0, 24)} className="mt-4">
        {paragraph}
      </p>
    ))}
    <h4 className="mt-6 text-[18px] font-bold">Особливості</h4>
    <ul className="mt-3 list-disc space-y-2 pl-5">
      {DESCRIPTION_FEATURES.map((feature) => (
        <li key={feature}>{feature}</li>
      ))}
    </ul>
  </div>
);

const ReviewsCard = () => (
  <div className="border-2 border-black bg-my-white p-6 text-black">
    <h3 className="text-[20px] font-bold">Відгуки покупців</h3>
    <p className="mt-4 text-[16px] leading-relaxed text-[#555]">
      Відгуків поки немає. Будьте першим, хто поділиться враженнями про цей
      товар.
    </p>
    <button
      type="button"
      className="mt-5 h-11 border-2 border-black bg-my-dot-pink px-6 text-[16px] font-medium text-white shadow-[4px_4px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
    >
      Залишити відгук
    </button>
  </div>
);

export const ProductPage = () => {
  const { productId } = useParams<{ productId: string }>();
  const detailsRef = useRef<HTMLDivElement>(null);

  const [activeImage, setActiveImage] = useState(0);
  const [topTab, setTopTab] = useState<DetailTab>('about');
  const [detailTab, setDetailTab] = useState<DetailTab>('characteristics');
  const [delivery, setDelivery] = useState<NovaPoshtaSelection | null>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [showStore, setShowStore] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const currentImage = GALLERY[activeImage];
  const isFirstImage = activeImage === 0;
  const isLastImage = activeImage === GALLERY.length - 1;

  const handleTopTab = (tab: DetailTab) => {
    setTopTab(tab);
    setDetailTab(tab);
    detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDetailTab = (tab: DetailTab) => {
    setDetailTab(tab);
    setTopTab(tab);
  };

  return (
    <>
      <section
        className="mx-auto mt-12 w-360 px-20 font-['Onest'] text-black"
        data-product-id={productId}
      >
        {/* Breadcrumb */}
        <nav
          aria-label="Навігація"
          className="mb-6 flex items-center gap-2 text-[20px] font-bold leading-none"
        >
          <Link to="/" aria-label="На головну" className="shrink-0">
            <img src={homeIcon} alt="" className="size-10" />
          </Link>
          <img src={arrowIcon} alt="" className="size-5 shrink-0" />
          <Link
            to={`/category/${PRODUCT.categoryId}`}
            className="hover:underline"
          >
            {PRODUCT.categoryName}
          </Link>
          <img src={arrowIcon} alt="" className="size-5 shrink-0" />
          <span>{PRODUCT.shortName}</span>
        </nav>

        {/* Title */}
        <h1 className="flex min-h-[108px] items-center border-2 border-black bg-my-white px-6 py-4 text-[30px] font-bold leading-[1.25] shadow-[4px_4px_0_0_#000]">
          {PRODUCT.title}
        </h1>

        {/* Top tabs */}
        <div
          className="mt-10 flex items-center gap-12"
          role="tablist"
          aria-label="Розділи товару"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={topTab === tab.id}
              aria-controls="product-details"
              onClick={() => handleTopTab(tab.id)}
              className={`pb-2 text-[20px] leading-none ${
                topTab === tab.id
                  ? 'border-b-[3px] border-black font-bold'
                  : 'font-medium hover:underline'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main product block */}
        <div className="mt-2 grid grid-cols-2 items-start gap-6">
          {/* Gallery */}
          <div>
            <div className="relative aspect-square w-full border-2 border-black bg-my-white">
              <span className="absolute left-4 top-4 z-10 rounded-[4px] border border-black bg-badge-sale px-3 py-1 text-[16px] font-bold leading-none">
                {PRODUCT.badge}
              </span>

              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="h-full w-full object-contain p-2"
              />

              <button
                type="button"
                aria-label="Попереднє фото"
                disabled={isFirstImage}
                onClick={() =>
                  setActiveImage((prev) => Math.max(0, prev - 1))
                }
                className="absolute left-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-black bg-my-dot-orange text-black shadow-[3px_3px_0_0_#000] disabled:cursor-default disabled:border-[#9a9a9a] disabled:bg-my-white disabled:text-[#9a9a9a] disabled:shadow-none"
              >
                <Icon name="chevronLeft" className="size-6" />
              </button>

              <button
                type="button"
                aria-label="Наступне фото"
                disabled={isLastImage}
                onClick={() =>
                  setActiveImage((prev) =>
                    Math.min(GALLERY.length - 1, prev + 1)
                  )
                }
                className="absolute right-3 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-black bg-my-dot-orange text-black shadow-[3px_3px_0_0_#000] disabled:cursor-default disabled:border-[#9a9a9a] disabled:bg-my-white disabled:text-[#9a9a9a] disabled:shadow-none"
              >
                <Icon name="chevronRight" className="size-6" />
              </button>

              <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 gap-2.5">
                {GALLERY.map((item, index) => (
                  <button
                    key={item.alt}
                    type="button"
                    aria-label={`Фото ${index + 1}`}
                    aria-current={activeImage === index}
                    onClick={() => setActiveImage(index)}
                    className={`size-5 rounded-full border border-black shadow-[2px_2px_0_0_#000] ${
                      activeImage === index
                        ? 'bg-my-dot-pink'
                        : 'bg-my-dot-orange'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="mt-6 grid grid-cols-4 gap-4">
              {GALLERY.map((item, index) => (
                <button
                  key={item.thumb}
                  type="button"
                  aria-label={`Показати фото ${index + 1}`}
                  aria-pressed={activeImage === index}
                  onClick={() => setActiveImage(index)}
                  className={`aspect-square border-2 bg-my-white p-1.5 transition-shadow ${
                    activeImage === index
                      ? 'border-black shadow-[4px_4px_0_0_#000]'
                      : 'border-black/70 hover:border-black'
                  }`}
                >
                  <img
                    src={item.thumb}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Purchase info */}
          <div>
            {/* Availability row */}
            <div className="mb-3 flex items-center">
              {PRODUCT.inStock && (
                <span className="rounded-[4px] border border-black bg-badge-new px-3 py-1 text-[18px] font-medium leading-none">
                  Є в наявності
                </span>
              )}
              <span className="ms-10 text-[18px] leading-none text-[#7A7A7A]">
                Код товару: {PRODUCT.code}
              </span>
              <div className="ms-auto">
                <StarsRow />
              </div>
            </div>

            {/* Price and buy */}
            <div className="flex min-h-[72px] items-center border-2 border-black bg-my-white px-4 py-2 shadow-[4px_4px_0_0_#000]">
              <div className="flex w-24 shrink-0 flex-col leading-none">
                <span className="text-[16px] text-[#8c8c8c] line-through">
                  {formatPrice(PRODUCT.oldPrice)} ₴
                </span>
                <span className="mt-1.5 text-[22px] font-bold">
                  {formatPrice(PRODUCT.price)} ₴
                </span>
              </div>
              <button
                type="button"
                className="ms-4 h-11 w-48 border-2 border-black bg-my-dot-pink text-[18px] font-medium text-white shadow-[3px_3px_0_0_#000] transition-transform hover:bg-[#7a2be0] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                Купити
              </button>
              <button
                type="button"
                aria-label={
                  isFavorite
                    ? 'Прибрати з бажань'
                    : 'Додати до бажань'
                }
                aria-pressed={isFavorite}
                onClick={() => setIsFavorite((prev) => !prev)}
                className="ms-4 flex size-11 shrink-0 items-center justify-center"
              >
                <Icon
                  name="heart"
                  fill={isFavorite ? '#f87171' : '#ffd23f'}
                  className={`size-9 transition-transform ${
                    isFavorite ? 'scale-110' : ''
                  }`}
                />
              </button>
            </div>

            {/* Delivery */}
            <div className="mt-2 border-2 border-black bg-my-white p-6 shadow-[4px_4px_0_0_#000]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Icon name="pin" className="size-6 shrink-0" />
                  <h2 className="text-[20px] font-bold leading-none">
                    Доставка в
                  </h2>
                </div>
                <button
                  type="button"
                  aria-expanded={isPickerOpen}
                  aria-controls="np-picker-panel"
                  onClick={() => setIsPickerOpen((prev) => !prev)}
                  className="text-[18px] leading-none text-my-dot-pink underline decoration-1 underline-offset-4 hover:text-[#6f22d6]"
                >
                  {delivery
                    ? delivery.city.name
                    : 'Виберіть своє місто'}
                </button>
              </div>

              {delivery && !isPickerOpen && (
                <p className="mt-3 text-[15px] leading-snug text-[#555]">
                  {formatPointLabel(delivery)}
                </p>
              )}

              <div
                id="np-picker-panel"
                className={
                  isPickerOpen
                    ? 'mt-4 border-2 border-black bg-my-background/40 p-4'
                    : 'hidden'
                }
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[16px] font-bold">
                    Виберіть місто та відділення
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsPickerOpen(false)}
                    className="text-[14px] font-medium underline underline-offset-2 hover:text-my-dot-pink"
                  >
                    Згорнути
                  </button>
                </div>
                <NovaPoshtaPicker onChange={setDelivery} />
              </div>

              <div className="mt-4 flex flex-col">
                <div className="flex h-12 items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Icon name="store" className="size-6 shrink-0" />
                    <span className="text-[18px] leading-none">
                      Безкоштовний самовивіз
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowStore((prev) => !prev)}
                    className="text-[18px] leading-none text-my-dot-pink underline decoration-1 underline-offset-4 hover:text-[#6f22d6]"
                  >
                    Обрати магазин
                  </button>
                </div>
                {showStore && (
                  <p className="-mt-1 mb-2 pl-8 text-[15px] leading-snug text-[#555]">
                    м. Київ, вул. Гришка, 3-А
                  </p>
                )}

                {DELIVERY_OPTIONS.map((option) => (
                  <div
                    key={option.label}
                    className="flex h-12 items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-2">
                      <Icon name={option.icon} className="size-6 shrink-0" />
                      <span className="text-[18px] leading-none">
                        {option.label}
                      </span>
                    </div>
                    <span className="text-[18px] font-medium leading-none">
                      {option.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between text-[14px] font-medium leading-none">
                <span>Деталі на сторінці</span>
                <button
                  type="button"
                  className="underline decoration-1 underline-offset-2 hover:text-my-dot-pink"
                >
                  « Доставка і оплата »
                </button>
              </div>
            </div>

            {/* Payment */}
            <div className="mt-5 border-2 border-black bg-my-white p-6 shadow-[4px_4px_0_0_#000]">
              <div className="flex items-center gap-2">
                <Icon name="card" className="size-6 shrink-0" />
                <h2 className="text-[20px] font-bold leading-none">
                  Способи оплати:
                </h2>
              </div>
              <p className="mt-3 text-[18px] leading-[1.35]">
                Готівкою при отриманні товару, Накладений платіж, Visa та
                MasterCard, Переказ на рахунок ФОП та ТОВ
              </p>
            </div>

            {/* Warranty */}
            <div className="mt-5 border-2 border-black bg-my-white p-6 shadow-[4px_4px_0_0_#000]">
              <div className="flex items-center gap-2">
                <Icon name="shield" className="size-6 shrink-0" />
                <h2 className="text-[20px] font-bold leading-none">
                  Гарантія:
                </h2>
              </div>
              <p className="mt-3 text-[18px] leading-[1.35]">
                90 днів. Обмін/повернення товару впродовж 14 днів.
              </p>
            </div>
          </div>
        </div>
        <div className="h-14" />
      </section>

      {/* Related products */}
      <ProductSlider
        title="З цим товаром купують"
        products={BEST_OFFERS}
        actionLabel="Дивитись всі"
        actionTo={`/category/${PRODUCT.categoryId}`}
      />

      {/* Details tabs section */}
      <section
        ref={detailsRef}
        id="product-details"
        className="mx-auto w-360 scroll-mt-6 px-20 font-['Onest'] text-black"
      >
        <div
          className="flex items-center gap-5"
          role="tablist"
          aria-label="Детальна інформація"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={detailTab === tab.id}
              onClick={() => handleDetailTab(tab.id)}
              className={`border-2 border-black px-6 py-3 text-[18px] leading-none ${
                detailTab === tab.id
                  ? 'bg-my-dot-orange font-bold'
                  : 'bg-my-white font-medium hover:bg-my-background'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_410px] items-start gap-6">
          <div>
            {detailTab === 'characteristics' && <SpecCard />}
            {detailTab === 'about' && <AboutCard />}
            {detailTab === 'reviews' && <ReviewsCard />}
          </div>
          <ProductSummaryCard />
        </div>
        <div className="h-20" />
      </section>
    </>
  );
};
