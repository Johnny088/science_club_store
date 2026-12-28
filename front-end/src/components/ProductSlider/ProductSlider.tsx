import { useState } from 'react';
import { Link } from 'react-router-dom';
import leftArrow from '../../assets/left_arrow.png';
import rightArrow from '../../assets/right_arrow.png';
import { Icon } from '@/components/Icon';
import { ProductCard } from '../ProductCard/ProductCard';
import type { Product } from '@/constants';

type ProductSliderProps = {
  title: string;
  products: Product[];
  visibleCount?: number;
  actionLabel?: string;
  actionTo?: string;
};

export const ProductSlider = ({
  title,
  products,
  visibleCount = 4,
  actionLabel,
  actionTo,
}: ProductSliderProps) => {
  const [start, setStart] = useState(0);
  const maxStart = Math.max(0, products.length - visibleCount);
  const visible = products.slice(start, start + visibleCount);

  return (
    <section className="mx-auto mb-14.5 w-360">
      <div className="mx-20 flex items-center">
        <Icon name="heart" className="me-1 size-8" />
        <h2 className="text-[32px] font-bold">{title}</h2>
        {actionLabel && actionTo && (
          <Link
            to={actionTo}
            className="ms-auto font-['Onest'] text-[16px] text-black underline-offset-4 hover:underline"
          >
            {actionLabel}
          </Link>
        )}
      </div>

      <div className="mt-6 flex items-center">
        <button
          type="button"
          onClick={() => setStart((prev) => Math.max(0, prev - visibleCount))}
          disabled={start === 0}
          aria-label="Попередні товари"
          className="flex size-16 shrink-0 items-center justify-center disabled:opacity-40"
        >
          <img src={leftArrow} alt="" className="size-10" />
        </button>

        <div className="mx-auto flex gap-6">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            setStart((prev) => Math.min(maxStart, prev + visibleCount))
          }
          disabled={start >= maxStart}
          aria-label="Наступні товари"
          className="flex size-16 shrink-0 items-center justify-center disabled:opacity-40"
        >
          <img src={rightArrow} alt="" className="size-10" />
        </button>
      </div>
    </section>
  );
};
