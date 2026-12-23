import { useState } from 'react';
import leftArrow from '../../assets/left_arrow.png';
import rightArrow from '../../assets/right_arrow.png';
import wishList from '../../assets/wish_list.png';
import { ProductCard } from '../ProductCard/ProductCard';
import type { Product } from '@/constants';

type ProductSliderProps = {
  title: string;
  products: Product[];
  visibleCount?: number;
};

export const ProductSlider = ({
  title,
  products,
  visibleCount = 4,
}: ProductSliderProps) => {
  const [start, setStart] = useState(0);
  const maxStart = Math.max(0, products.length - visibleCount);
  const visible = products.slice(start, start + visibleCount);

  return (
    <section className="mx-auto mb-14.5 w-360">
      <div className="flex w-350 items-center">
        <img src={wishList} alt="" className="ms-20 me-1 size-8" />
        <h2 className="text-[32px] font-bold">{title}</h2>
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
