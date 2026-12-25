import { CATEGORIES } from '@/constants';

import wishList from '../../assets/wish_list.png';
import leftArrow from '../../assets/left_arrow.png';
import rightArrow from '../../assets/right_arrow.png';
import imgTest from '../../assets/popular_test.webp';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const cardCount = 4;

export const PopularCategories = () => {
  const [start, setStart] = useState(0);
  const visible = CATEGORIES.slice(start, start + cardCount);

  return (
    <section className="mx-auto w-360 mb-14.5">
      <div className="flex items-center w-350">
        <img src={wishList} alt="" className="size-8 ms-20 me-1" />
        <h2 className="font-bold text-[32px]">Популярні категорії</h2>
      </div>

      <div className="flex items-center">
        <button
          onClick={() => setStart((prev) => prev - 1)}
          disabled={start === 0}
          className="disabled:opacity-40"
        >
          <img src={leftArrow} alt="left arrow" className="size-10 me-5" />
        </button>

        <div className="mt-6 flex gap-6 mx-auto">
          {visible.map((category) => (
            <Link
              to={`/category/${category.id}`}
              key={category.id}
              className="flex flex-col items-center cursor-pointer"
              onClick={() => console.log(category.name)}
            >
              <img
                src={imgTest}
                alt={category.name}
                className="size-75.5 mb-9.5"
              />

              <p className="font-[600px] text-[24px]">{category.name}</p>
            </Link>
          ))}
        </div>
        <button
          onClick={() => setStart((prev) => prev + 1)}
          // disabled={Math.max(CATEGORIES.length / cardCount) <= start}
          disabled={CATEGORIES.length - cardCount <= start}
          className="disabled:opacity-40"
        >
          <img src={rightArrow} alt="right arrow" className="size-10 ms-5" />
        </button>
      </div>
    </section>
  );
};
