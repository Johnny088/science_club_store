import homeIcon from '../../assets/icons/category_hero_icon.svg';
import arrowIcon from '../../assets/icons/category_arrow.svg';
import heart from '../../assets/icons/heart.svg';

import { useParams } from 'react-router-dom';
import { CATEGORIES } from '@/constants';
import { NotFoundPage } from '@/components/NotFoundPage/NotFoundPage';

import arrowTop from '../../assets/icons/arrow_top_icon.svg';
import arrowDown from '../../assets/icons/arrow_down_icon.svg';

import { BEST_OFFERS as categoryProducts } from '@/constants';

import { useState } from 'react';
import { ProductCard } from '@/components/ProductCard/ProductCard';

const rangeClass =
  'pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent ' +
  '[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#5b5fd6] ' +
  '[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#5b5fd6]';

export const CategoryPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const id = Number(categoryId);
  const category = CATEGORIES.find((item) => item.id === id);

  const [filterPrice, setFilterPrice] = useState<boolean>(false);
  const [minPriceValue, setMinPriceValue] = useState<number>(250);
  const [maxPriceValue, setMaxPriceValue] = useState<number>(67850);

  const [brandFilter, setBrandFilter] = useState<boolean>(false);
  const [ageFilter, setAgeFilter] = useState<boolean>(false);
  const [sexFilter, setSexFilter] = useState<boolean>(false);
  const [countryFilter, setCountryFilter] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<boolean>(false);

  const labelClass =
    "flex items-center font-['Onest'] font-normal text-[16px] leading-none tracking-normal text-black";
  const inputClass = 'size-6 me-2';
  const spanClass =
    " ms-2 font-['Onest'] font-normal text-[16px] leading-none tracking-normal text-[#7A7A7A]";

  const filterBoxClass =
    'w-65 shrink-0 bg-my-white flex  ps-4 py-2.5 mb-4 border-2 cursor-pointer justify-between';

  const tempTotal = 10;

  if (!category) return <NotFoundPage />;
  return (
    <section className="mt-15 w-360">
      <div className="flex items-center mb-6 ms-20">
        <img src={homeIcon} alt="home icon" className="size-10 me-2" />
        <img src={arrowIcon} alt="arrow icon" className="size-5 me-3" />{' '}
        <p className="font-['Onest'] font-bold not-italic text-[20px] leading-none tracking-[0%] text-black">
          {category.name}
        </p>
      </div>
      <div className="flex mb-12.5 ms-20 justify-between me-20">
        <div className="flex items-center me-155">
          <img src={heart} alt="heart" className="size-10 me-2.5" />
          <h2 className="font-['Onest'] font-bold text-[32px] leading-none tracking-[0%]">
            {category.name}
          </h2>
        </div>
        <span
          className={filterBoxClass}
          onClick={() => setSortBy((prev) => !prev)}
        >
          By rating
          <img
            src={sortBy ? arrowDown : arrowTop}
            alt=""
            className="size-5 me-2.5 "
          />
        </span>
      </div>
      <div className="flex ms-20">
        <form action="" className="w-65 me-16.5 ">
          {/* price */}
          <div className="flex flex-col">
            <div className="flex flex-col cursor-pointer">
              <span
                className={filterBoxClass}
                onClick={() => setFilterPrice((prev) => !prev)}
              >
                Ціна, грн
                <img
                  src={filterPrice ? arrowDown : arrowTop}
                  alt=""
                  className="size-5 me-2.5 "
                />
              </span>
              {filterPrice && (
                <>
                  <div className="flex">
                    <input
                      type="number"
                      className="w-21 h-10 bg-my-white border-2 text-center me-2.5
                  [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none
                  "
                      value={minPriceValue}
                      name="minValue"
                    />
                    <p className="text-[20px] font-bold me-2.5">-</p>
                    <input
                      type="number"
                      className="w-21 h-10 bg-my-white border-2 text-center me-4
                  [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      value={maxPriceValue}
                      name="maxValue"
                    />
                    <button
                      className="font-['Onest'] font-bold text-[16px] leading-none tracking-normal 
                px-3 py-2 border-2 bg-my-white shadow-[4px_4px_0_0_#000]"
                    >
                      ok
                    </button>
                  </div>
                  <div className="relative mt-6 h-7">
                    {/* price bar */}
                    <div className="absolute inset-x-0 top-1/2 mx-auto h-2 w-63 -translate-y-1/2 rounded-full bg-[#5D5FEF]" />

                    <input
                      type="range"
                      min={250}
                      max={67850}
                      step={1}
                      value={minPriceValue}
                      onChange={(e) =>
                        setMinPriceValue(
                          Math.min(Number(e.target.value), maxPriceValue - 10)
                        )
                      }
                      className={rangeClass}
                    />

                    <input
                      type="range"
                      min={250}
                      max={67850}
                      step={1}
                      value={maxPriceValue}
                      onChange={(e) =>
                        setMaxPriceValue(
                          Math.max(Number(e.target.value), minPriceValue + 10)
                        )
                      }
                      className={rangeClass}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
          {/* brand */}
          <div className="flex flex-col cursor-pointer gap-2">
            <span
              className={filterBoxClass}
              onClick={() => setBrandFilter((prev) => !prev)}
            >
              Бренди
              <img
                src={brandFilter ? arrowDown : arrowTop}
                alt=""
                className="size-5 me-2.5 "
              />
            </span>
            {brandFilter && (
              <>
                <label
                  className="flex items-center 
                font-['Onest'] font-normal text-[16px] leading-none tracking-normal text-black"
                >
                  <input
                    type="checkbox"
                    value={'adeept'}
                    name="brand"
                    className={inputClass}
                  />
                  Adeept
                  <span className={spanClass}>{`(${tempTotal})`}</span>
                </label>
                <label className={labelClass}>
                  <input
                    type="checkbox"
                    value={'arduino'}
                    name="brand"
                    className={inputClass}
                  />
                  Arduino
                </label>
                <label className={labelClass}>
                  <input
                    type="checkbox"
                    value={'boffin'}
                    name="brand"
                    className={inputClass}
                  />
                  Boffin
                  <span className={spanClass}>{`(${tempTotal})`}</span>
                </label>
                <label className={labelClass}>
                  <input
                    type="checkbox"
                    value={'dfrobot'}
                    name="brand"
                    className={inputClass}
                  />
                  DFRobot
                  <span className={spanClass}>{`(${tempTotal})`}</span>
                </label>
                <label className={labelClass}>
                  <input
                    type="checkbox"
                    value={'doka'}
                    name="brand"
                    className={inputClass}
                  />
                  DOKA
                  <span className={spanClass}>{`(${tempTotal})`}</span>
                </label>
                <label className={labelClass}>
                  <input
                    type="checkbox"
                    value={'keyestudio'}
                    name="brand"
                    className={inputClass}
                  />
                  Keyestudio
                  <span className={spanClass}>{`(${tempTotal})`}</span>
                </label>
                <label className={labelClass}>
                  <input
                    type="checkbox"
                    value={'pololu'}
                    name="brand"
                    className={inputClass}
                  />
                  Pololu
                  <span className={spanClass}>{`(${tempTotal})`}</span>
                </label>
                <button
                  className="self-end font-['Onest'] font-normal text-[14px] 
                  leading-none tracking-normal text-[#7A7A7A]"
                >
                  Показати більше
                </button>
              </>
            )}
            {/* age */}
            <div className="flex flex-col cursor-pointer gap-2">
              <span
                className={filterBoxClass}
                onClick={() => setAgeFilter((prev) => !prev)}
              >
                Вік
                <img
                  src={ageFilter ? arrowDown : arrowTop}
                  alt=""
                  className="size-5 me-2.5 "
                />
              </span>
              {ageFilter && (
                <>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'sevenToTen'}
                      name="age"
                      className={inputClass}
                    />
                    7-10 років
                    <span className={spanClass}>{`(${tempTotal})`}</span>
                  </label>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'elevenToThirtin'}
                      name="brand"
                      className={inputClass}
                    />
                    11-13 років
                    <span className={spanClass}>{`(${tempTotal})`}</span>
                  </label>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'fromFourthteen'}
                      name="brand"
                      className={inputClass}
                    />
                    від 14 років
                    <span className={spanClass}>{`(${tempTotal})`}</span>
                  </label>
                </>
              )}
            </div>
            {/* sex filter */}
            <div className="flex flex-col cursor-pointer gap-2">
              <span
                className={filterBoxClass}
                onClick={() => setSexFilter((prev) => !prev)}
              >
                Стать
                <img
                  src={sexFilter ? arrowDown : arrowTop}
                  alt="sex"
                  className="size-5 me-2.5 "
                />
              </span>
              {sexFilter && (
                <>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'forGirls'}
                      name="sex"
                      className={inputClass}
                    />
                    Для дівчаток
                    <span className={spanClass}>{`(${tempTotal})`}</span>
                  </label>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'forBoys'}
                      name="sex"
                      className={inputClass}
                    />
                    Для хлопчиків
                    <span className={spanClass}>{`(${tempTotal})`}</span>
                  </label>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'forEveryone'}
                      name="sex"
                      className={inputClass}
                    />
                    Для дівчаток та хлопчиків
                    <span className={spanClass}>{`(${tempTotal})`}</span>
                  </label>
                </>
              )}
            </div>
            {/* Country filter */}
            <div className="flex flex-col cursor-pointer gap-2">
              <span
                className={filterBoxClass}
                onClick={() => setCountryFilter((prev) => !prev)}
              >
                Країна-виробник
                <img
                  src={countryFilter ? arrowDown : arrowTop}
                  alt="country"
                  className="size-5 me-2.5"
                />
              </span>
              {countryFilter && (
                <>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'test1'}
                      name="country"
                      className={inputClass}
                    />
                    test 1<span className={spanClass}>{`(${tempTotal})`}</span>
                  </label>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'test2'}
                      name="country"
                      className={inputClass}
                    />
                    test 2<span className={spanClass}>{`(${tempTotal})`}</span>
                  </label>
                  <label className={labelClass}>
                    <input
                      type="checkbox"
                      value={'test3'}
                      name="country"
                      className={inputClass}
                    />
                    test 3
                    <span
                      className={`${spanClass} ms-`}
                    >{`(${tempTotal})`}</span>
                  </label>
                </>
              )}
            </div>
          </div>
        </form>

        {/* ////////////////////////////////////////////////////////// */}
        {/* <div className="flex flex-wrap"></div> */}
        <div className="flex max-w-238.5 flex-wrap content-start gap-6 mb-14.5">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
