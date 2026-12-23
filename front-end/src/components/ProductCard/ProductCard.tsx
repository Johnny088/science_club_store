import cartIcon from '../../assets/cart.png';
import wishListIcon from '../../assets/wish_list.png';
import type { Product } from '@/constants';

const Star = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden="true">
    <path
      d="M12 2.6l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.42l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.6z"
      fill={active ? '#ffd23f' : '#fff'}
      stroke="#000"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const CommentIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-3.5 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path
      d="M21 12a7 7 0 0 1-7 7H7l-4 3v-5.5A7 7 0 0 1 3 12V9a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v3Z"
      strokeLinejoin="round"
    />
  </svg>
);

const formatPrice = (price: number) =>
  String(price).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const badgeStyles = {
  new: 'bg-badge-new',
  sale: 'bg-badge-sale',
} as const;

type ProductCardProps = {
  product: Product;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const {
    title,
    price,
    oldPrice,
    image,
    rating,
    reviews,
    badge,
    badgeType = 'new',
  } = product;

  return (
    <article className="relative flex w-75.5 shrink-0 flex-col border-2 border-black bg-white shadow-[4px_4px_0_0_#000]">
      <div className="relative h-52 shrink-0 overflow-hidden bg-white">
        {image && (
          <img src={image} alt={title} className="size-full object-cover" />
        )}

        {badge && (
          <span
            className={`absolute left-3 top-3 border border-black px-2 py-0.5 text-[12px] font-bold uppercase ${badgeStyles[badgeType]}`}
          >
            {badge}
          </span>
        )}

        <button
          type="button"
          aria-label="Додати в бажання"
          className="absolute right-3 top-3"
        >
          <img src={wishListIcon} alt="" className="size-7" />
        </button>
      </div>

      <div className="flex flex-1 flex-col bg-card-bg p-3">
        <div className="flex items-center justify-between">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} active={index < Math.round(rating)} />
            ))}
          </div>

          <div className="flex items-center gap-1 text-[12px]">
            <CommentIcon />
            <span>{reviews}</span>
          </div>
        </div>

        <p className="mt-1.5 line-clamp-3 min-h-13 text-[14px] leading-tight">
          {title}
        </p>

        <div className="mt-auto flex items-end justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-[18px] font-bold">
              {formatPrice(price)} ₴
            </span>
            {oldPrice !== undefined && (
              <span className="text-[13px] text-[#8c8c8c] line-through">
                {formatPrice(oldPrice)} ₴
              </span>
            )}
          </div>

          <button type="button" aria-label="Додати в кошик">
            <img src={cartIcon} alt="" className="size-6" />
          </button>
        </div>
      </div>
    </article>
  );
};
