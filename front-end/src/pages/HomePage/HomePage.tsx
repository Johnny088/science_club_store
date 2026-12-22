import { useState } from 'react';
import test1 from '../../assets/test1.jpg';
import test2 from '../../assets/test2.jpg';
import test3 from '../../assets/test3.jpg';
import test4 from '../../assets/test4.jpg';
import test5 from '../../assets/test5.jpg';
import leftArrow from '../../assets/left_arrow.png';
import rightArrow from '../../assets/right_arrow.png';
// import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const photos = [
  { id: 0, photo: test1 },
  { id: 1, photo: test2 },
  { id: 2, photo: test3 },
  { id: 3, photo: test4 },
  { id: 4, photo: test5 },
];

// export const HomePage = () => {
//   //   const [sliderPhotos, setSliderPhotos] = useState<string[] | []>([]);
//   const [heroSliderIndex, setHeroSliderIndex] = useState<number>(0);
//   const [currentHeroPhoto, setCurrentHeroPhoto] = useState<string>(test1);

//   const leftArrowHandler = () => {
//     if (heroSliderIndex === 0) {
//       return;
//     }
//     console.log('left click');
//     setHeroSliderIndex((prev) => prev - 1);
//     setCurrentHeroPhoto(photos[heroSliderIndex].photo);
//   };

//   const rightArrowHandler = () => {
//     if (heroSliderIndex === photos.length - 1) {
//       return;
//     }
//     console.log('right click');
//     setHeroSliderIndex((prev) => prev + 1);
//     setCurrentHeroPhoto(photos[heroSliderIndex + 1].photo);
//   };
//   return (
//     <section className="w-360 mx-auto">
//       <img
//         src={currentHeroPhoto}
//         alt="hero product photo"
//         className="w-360 h-144"
//       />
//       <img src={leftArrow} alt="left arrow" onClick={leftArrowHandler} />
//       <img src={rightArrow} alt="right arrow" onClick={rightArrowHandler} />
//     </section>
//   );
// };

export const HomePage = () => {
  const [heroSliderIndex, setHeroSliderIndex] = useState(0);
  const currentHeroPhoto = photos[heroSliderIndex].photo;

  const leftArrowHandler = () => {
    setHeroSliderIndex((prev) => Math.max(0, prev - 1));
  };

  const rightArrowHandler = () => {
    setHeroSliderIndex((prev) => Math.min(photos.length - 1, prev + 1));
  };

  return (
    <section className="relative mx-auto w-360">
      <img
        src={currentHeroPhoto}
        alt="hero product photo"
        className="h-144 w-7xl object-cover mx-auto mb-7.5"
      />

      <button
        type="button"
        onClick={leftArrowHandler}
        disabled={heroSliderIndex === 0}
        aria-label="Previous slide"
        className="absolute left-0 top-1/2 flex size-16 -translate-y-1/2 items-center justify-center rounded-full disabled:opacity-40"
      >
        <img src={leftArrow} alt="slide back" />
      </button>

      <button
        type="button"
        onClick={rightArrowHandler}
        disabled={heroSliderIndex === photos.length - 1}
        aria-label="Next slide"
        className="absolute right-0 top-1/2 flex size-16 -translate-y-1/2 
        items-center justify-center rounded-full disabled:opacity-40"
      >
        <img src={rightArrow} alt="slide forward" />
      </button>

      {/* dots */}
      <div className="flex justify-center gap-3 mx-auto">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setHeroSliderIndex(index)}
            className={` size-6 rounded-full ${
              index === heroSliderIndex ? 'bg-my-dot-pink' : 'bg-my-dot-orange'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
