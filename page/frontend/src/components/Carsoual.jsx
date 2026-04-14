import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import img1 from "../../public/images/NV_0397_Smith_social.jpg";
import img2 from "../../public/images/img.jpg";
import bg1 from "../../public/images/bg.jpg";
import bg2 from "../../public/images/360_F_213650532_KWG8wWzHEofulksZeyThdCVFENjmPYKa.jpg";
import img3 from "../../public/images/1.png"
// import bg3 from '../../public/images/'
export default function MyCarousel() {
  const [animateText, setAnimateText] = useState(true);
  const slides = [
    { name: "First Slide", p: "This is the first description", img: img3, bg: bg1 },
    { name: "Second Slide", p: "This is the second description", img: img2, bg: bg2 },
    { name: "Third Slide", p: "This is the third description", img: img1, bg: "/img3.jpg" },
  ];
  const handleSlideChange = () => {
    setAnimateText(false);
    requestAnimationFrame(() => setAnimateText(true));
  };
  return (
    <div className="">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={20}
        slidesPerView={1}
        onSlideChange={handleSlideChange}
        className="w-full h-[400px] sm:h-[500px] lg:h-[600px]"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative flex flex-col lg:flex-row justify-center   items-center h-full sm:gap-8 px-4 sm:px-8  sm:mt-[40px] bg-white z-10"
            >
              {/* SVG background with arc cut */}
              <svg
                className="absolute inset-0 w-full h-full "
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <defs>
                  <mask id={`arcMask-${index}`}>
                    <rect width="100%" height="100%" fill="white" />
                    <circle cx="115%" cy="10%" r="780" fill="white"  />
                  </mask>
              
                </defs>
              <image
    href={item.bg}
    className="bg-black bg-opacity-50"
    width="80%"
    height="100%"
    preserveAspectRatio="xMidYMid slice"
    mask={`url(#arcMask-${index})`}
  />
            <circle cx="115%" cy="10%" r="780" fill="white" />   
              </svg>

              {/* Overlay */}
              <div className="absolute inset-0 bg-sky-400 bg-opacity-10"></div>

              {/* Text Content */}
              <div
                className={`relative flex flex-col  items-start text-white z-10 
                           text-center lg:text-left px-4 sm:px-0  ml-20
                           ${animateText ? "animate-slide-in-delayed" : ""}`}
              >
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold max-w-lg">{item.name}</h1>
                <p className="mt-2 text-sm sm:text-base">{item.p}</p>
                <button className="mt-4 border border-solid p-2 sm:p-3 bg-orange-600 text-sm sm:text-base">
                  View More
                </button>
              </div>

              {/* Right Image */}
              <div className="relative z-10 flex justify-center pl-80 ">
                <img
                  src={item.img}
                  alt=""
                  className="w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] lg:w-[300px] lg:h-[300px] 
                            object-cover rounded-lg ml-80    "
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
