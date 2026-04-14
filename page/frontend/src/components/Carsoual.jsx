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
    {
      name: "Precision Magnetics",
      p: "Advanced toroidal solutions engineered for industrial excellence and unmatched efficiency.",
      img: img3,
      video: "https://player.vimeo.com/external/434045526.sd.mp4?s=c27df37b420f188219c1186e24694435987f2b18&profile_id=139&oauth2_token_id=57447761"
    },
    {
      name: "Engineering Quality",
      p: "Uncompromising standards in every winding. We deliver precision-crafted magnetic components.",
      img: img2,
      video: "https://player.vimeo.com/external/475471612.sd.mp4?s=82c49926c4f03930b8e612984132be077977457a&profile_id=139&oauth2_token_id=57447761"
    },
    {
      name: "Global Innovation",
      p: "Powering technology partners worldwide with cutting-edge transformer technology and custom designs.",
      img: img1,
      video: "https://player.vimeo.com/external/459389133.sd.mp4?s=120092fae498c368d5f307ba8d2f1f44d82f7c00&profile_id=139&oauth2_token_id=57447761"
    },
  ];
  const handleSlideChange = () => {
    setAnimateText(false);
    requestAnimationFrame(() => setAnimateText(true));
  };
  return (
    <div className="">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={0}
        slidesPerView={1}
        onSlideChange={handleSlideChange}
        className="w-full h-[500px] sm:h-[600px] lg:h-[700px]"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative flex flex-col lg:flex-row justify-center items-center h-full sm:gap-8 bg-slate-50 dark:bg-neutral-950 z-10 transition-colors duration-300 overflow-hidden"
            >
              {/* Background Video */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover scale-110 opacity-30 dark:opacity-40 brightness-75 dark:brightness-50 transition-opacity duration-1000"
                  src={item.video}
                ></video>
              </div>

              {/* SVG overlay for masking/design */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <circle cx="115%" cy="10%" r="780" className="fill-slate-50 dark:fill-neutral-950 transition-colors duration-300" />
              </svg>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-50 dark:from-neutral-950 via-slate-50/70 dark:via-neutral-950/70 to-transparent z-0 transition-colors duration-300"></div>

              {/* Text Content */}
              <div
                className={`relative flex flex-col items-center lg:items-start z-10 
                           text-center lg:text-left px-6 sm:px-10 lg:ml-20 w-full max-w-2xl mx-auto lg:mx-0
                           ${animateText ? "animate-slide-in-delayed" : ""}`}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold w-full tracking-tighter bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500 dark:from-white dark:via-neutral-200 dark:to-neutral-400 bg-clip-text text-transparent drop-shadow-sm">{item.name}</h1>
                <p className="mt-8 text-lg sm:text-xl text-slate-700 dark:text-neutral-300 font-medium dark:font-light leading-relaxed w-full drop-shadow-sm">{item.p}</p>
                <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
                  {/* <button className="px-10 py-4 bg-amber-500 text-neutral-950 font-bold rounded-xl hover:bg-amber-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/20 active:scale-95">
                    Explore Solutions
                  </button> */}
                  {/* <button className="px-10 py-4 border-2 border-slate-300 dark:border-neutral-700 text-slate-700 dark:text-neutral-200 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-neutral-800 transition-all duration-300 active:scale-95">
                    View Catalog
                  </button> */}
                </div>
              </div>

              {/* Right Image */}
              <div className="relative z-10 flex justify-center lg:pl-32 mt-12 lg:mt-0 px-6">
                <div className="relative group">
                  {/* Glowing Effect Background */}
                  <div className="absolute -inset-4 bg-amber-500/20 rounded-full blur-3xl group-hover:bg-amber-500/30 transition-all duration-500"></div>
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] lg:w-[420px] lg:h-[420px] 
                              object-contain rounded-3xl shadow-2xl shadow-black/60 ring-1 ring-white/10 group-hover:scale-105 transition-transform duration-500 relative z-10"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

