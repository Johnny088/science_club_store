import homeIcon from '../../assets/icons/category_hero_icon.svg';
import arrowIcon from '../../assets/icons/category_arrow.svg';
import heart from '../../assets/icons/heart.svg';

interface Props {
  categoryName: string;
}

export const CategoryPage = ({ categoryName }: Props) => {
  return (
    <section className="mt-15 w-360">
      <div className="flex items-center mb-6 ms-20">
        <img src={homeIcon} alt="home icon" className="size-10 me-2" />
        <img src={arrowIcon} alt="arrow icon" className="size-5 me-3" />{' '}
        <p className="font-['Onest'] font-bold not-italic text-[20px] leading-none tracking-[0%] text-black">
          {categoryName}
        </p>
      </div>
      <div className="flex mb-12.5 ms-20">
        <div className="flex items-center me-155">
          <img src={heart} alt="heart" className="size-10 me-2.5" />
          <h2 className="font-['Onest'] font-bold text-[32px] leading-none tracking-[0%]">
            {categoryName}
          </h2>
        </div>
        {categoryName}
      </div>
      <div className="flex">
        <form action="" className="w-65 me-16.5"></form>
        <div className="flex flex-wrap"></div>
      </div>
    </section>
  );
};
