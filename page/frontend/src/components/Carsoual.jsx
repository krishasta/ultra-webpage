import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function MyCarousel({ slides = [] }) {
  const [animateText, setAnimateText] = useState(true);

  const handleSlideChange = () => {
    setAnimateText(false);
    requestAnimationFrame(() => setAnimateText(true));
  };

  if (!slides || slides.length === 0) return null;

  // Use the video from the first slide or a default if needed
  const videoSrc = slides[0]?.video;

  return (
    <div className="relative w-full min-h-[520px] sm:min-h-[580px] lg:h-[calc(100vh-4rem)] lg:min-h-[520px] lg:max-h-[720px] overflow-hidden bg-slate-50 dark:bg-neutral-950 transition-colors duration-300">
      {/* Background Video (Constant) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-100 dark:opacity-80 brightness-90 dark:brightness-75 transition-opacity duration-1000"
          src={videoSrc}
        ></video>
      </div>

      {/* Global Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-50/50 dark:from-neutral-800 via-slate-50/10 dark:via-neutral-950/30 to-transparent z-0 transition-colors duration-300 pointer-events-none"></div>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={0}
        slidesPerView={1}
        onSlideChange={handleSlideChange}
        className="w-full lg:h-full relative z-10"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index} className="lg:h-full">
            <div className="relative w-full lg:h-full flex items-center py-10 sm:py-14 lg:py-0 z-10">
              <div className="w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-10">
                {/* Text Content */}
                <div
                  className={`relative flex flex-col items-center lg:items-start z-10 
                             text-center lg:text-left w-full lg:w-1/2 max-w-2xl lg:max-w-none
                             ${animateText ? "animate-slide-in-delayed" : ""}`}
                >
                  <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-extrabold w-full tracking-tighter bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500 dark:from-white dark:via-neutral-200 dark:to-neutral-400 bg-clip-text text-transparent drop-shadow-sm">{item.name}</h1>
                  <p className="mt-4 sm:mt-6 lg:mt-8 text-base sm:text-lg xl:text-xl text-slate-700 dark:text-neutral-300 font-medium dark:font-light leading-relaxed max-w-xl drop-shadow-sm">{item.p}</p>
                  <div className="flex flex-wrap gap-4 mt-6 lg:mt-10 justify-center lg:justify-start">
                    {/* <button className="px-10 py-4 bg-amber-500 text-neutral-950 font-bold rounded-xl hover:bg-amber-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/20 active:scale-95">
                      Explore Solutions
                    </button> */}
                    {/* <button className="px-10 py-4 border-2 border-slate-300 dark:border-neutral-700 text-slate-700 dark:text-neutral-200 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-neutral-800 transition-all duration-300 active:scale-95">
                      View Catalog
                    </button> */}
                  </div>
                </div>

                {/* Right Image Group */}
                <div className="relative z-10 flex justify-center lg:justify-end w-full lg:w-1/2">
                  <div className="flex flex-row items-center gap-3 sm:gap-5 lg:gap-6 xl:gap-8">

                    {/* Big Image (Responsive Size) */}
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] md:w-[280px] md:h-[280px] lg:w-[270px] lg:h-[270px] xl:w-[350px] xl:h-[350px] 2xl:w-[420px] 2xl:h-[420px] shrink-0 object-cover bg-neutral-900/40 backdrop-blur-md rounded-3xl shadow-2xl shadow-black/80 ring-2 ring-white/10 hover:scale-105 transition-transform duration-500 z-20"
                    />

                    {/* Two Small Images (Stacked Vertically) */}
                    <div className="flex flex-col gap-3 sm:gap-4 lg:gap-5 xl:gap-6 shrink-0 z-20">
                      <img
                        src={item.images[1]}
                        alt={item.name}
                        className="w-[82px] h-[82px] sm:w-[110px] sm:h-[110px] md:w-[130px] md:h-[130px] lg:w-[125px] lg:h-[125px] xl:w-[155px] xl:h-[155px] 2xl:w-[160px] 2xl:h-[160px] object-cover bg-neutral-900/40 backdrop-blur-md rounded-2xl shadow-lg ring-2 ring-white/30 hover:scale-110 transition-transform duration-500"
                      />
                      <img
                        src={item.images[2]}
                        alt={item.name}
                        className="w-[82px] h-[82px] sm:w-[110px] sm:h-[110px] md:w-[130px] md:h-[130px] lg:w-[125px] lg:h-[125px] xl:w-[155px] xl:h-[155px] 2xl:w-[160px] 2xl:h-[160px] object-cover bg-neutral-900/40 backdrop-blur-md rounded-2xl shadow-xl ring-2 ring-white/30 hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

