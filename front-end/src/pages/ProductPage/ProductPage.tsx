import homeIcon from '../../assets/icons/category_hero_icon.svg';
import arrowIcon from '../../assets/icons/category_arrow.svg';
// import heart from '../../assets/icons/heart.svg';
import { useParams } from 'react-router-dom';

import { BEST_OFFERS } from '@/constants';

export const ProductPage = () => {
  const { productId } = useParams<string>();
  const id = Number(productId);
  const product = '';
  return (
    <section className="mt-15 w-360">
      <div className="flex items-center mb-6 ms-20">
        <img src={homeIcon} alt="home icon" className="size-10 me-2" />
        <img src={arrowIcon} alt="arrow icon" className="size-5 me-3" />
        <p className="font-['Onest'] font-bold not-italic text-[20px] leading-none tracking-[0%] text-black">
          {/* {product.name} */}
        </p>
      </div>
    </section>
  );
};
