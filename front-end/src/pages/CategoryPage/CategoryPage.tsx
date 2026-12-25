import homeIcon from '../../assets/icons/category_hero_icon.svg';
import arrowIcon from '../../assets/icons/category_arrow.svg';
import heart from '../../assets/icons/heart.svg';

import { useParams } from 'react-router-dom';
import { CATEGORIES } from '@/constants';
import { NotFoundPage } from '@/components/NotFoundPage/NotFoundPage';

import arrowTop from '../../assets/icons/arrow_top_icon.svg';
// import { useState } from 'react';

export const CategoryPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const id = Number(categoryId);
  const category = CATEGORIES.find((item) => item.id === id);

  if (!category) return <NotFoundPage />;

  // const [filterPrice, setFilterPrice] = useState<boolean>(false);
  return (
    <section className="mt-15 w-360">
      <div className="flex items-center mb-6 ms-20">
        <img src={homeIcon} alt="home icon" className="size-10 me-2" />
        <img src={arrowIcon} alt="arrow icon" className="size-5 me-3" />{' '}
        <p className="font-['Onest'] font-bold not-italic text-[20px] leading-none tracking-[0%] text-black">
          {category.name}
        </p>
      </div>
      <div className="flex mb-12.5 ms-20">
        <div className="flex items-center me-155">
          <img src={heart} alt="heart" className="size-10 me-2.5" />
          <h2 className="font-['Onest'] font-bold text-[32px] leading-none tracking-[0%]">
            {category.name}
          </h2>
        </div>
        {category.name}
      </div>
      <div className="flex ms-20">
        <form action="" className="w-65 me-16.5">
          <div className="flex flex-col">
            <div className="flex flex-col cursor-pointer">
              <span className="w-65 shrink-0 bg-my-white flex  ps-4 py-2.5 mb-4 border-2">
                Ціна, грн
                <img src={arrowTop} alt="" className="size-5 ms-34 " />
              </span>
              <div className="flex ">
                <input
                  type="number"
                  className="w-21 h-10 bg-my-white border-2 text-center me-2.5
                  [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none
                  "
                  value={250}
                />
                <p className="text-[20px] font-bold me-2.5">-</p>
                <input
                  type="number"
                  className="w-21 h-10 bg-my-white border-2 text-center 
                  [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  value={67850}
                />
              </div>
            </div>
          </div>
        </form>

        {/* ////////////////////////////////////////////////////////// */}
        <div className="flex flex-wrap"></div>
      </div>
    </section>
  );
};
