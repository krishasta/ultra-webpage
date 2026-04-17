import Loading from "../Loading";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useEffect, useState } from "react";
import img from "../../public/images/img.jpg";
import Carousel from "./Carsoual";
import { FaArrowCircleRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { NavLink } from "react-router";
import akira from "../../public/images/image.png";
import AOS from "aos";
import "aos/dist/aos.css";
import pro from "../../public/bg-remove/choke-removebg-preview.png"
import bg from '../../public/images/IMG_9910.JPG'
import w_2 from "../../public/images/IMG_9897.JPG"
import w_1 from "../../public/images/IMG_9907.JPG"
import w_3 from "../../public/images/IMG_9911.JPG"
const Home = () => {
  const [loading, setLoading] = useState(true);

  const scrooll = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }
  const brands = [
    { name: "akira", logo: akira },
    { name: "Stages Cycling", logo: "http://www.pope-pro.com/images/logo.png" },
    { name: "Vorwerk", logo: "/public/images/brand/ved.png" },
    { name: "Jabil", logo: "./public/images/brand/Logo (1).svg" },
    { name: "Dometic", logo: "/public/images/1.png" },
    { name: "Dometic", logo: "/public/images/1.png" },
  ];

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <>
          {/* Carousel */}
          <div className="bg-slate-50 dark:bg-neutral-950 relative pt-16 transition-colors duration-300">
            <Carousel />
          </div>

          {/* About Section */}
          <div className="relative w-full py-20 bg-slate-50 dark:bg-neutral-950 overflow-hidden transition-colors duration-300">
            {/* Subtle background glow */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-[120px] pointer-events-none"></div>
            <section>
              <div className="mt-4">
                <div
                  className="flex flex-col md:flex-row justify-center items-stretch gap-10 lg:gap-16 px-6 md:px-10 lg:max-w-7xl mx-auto"
                  data-aos="fade-in"
                >
                  {/* About Text */}
                  <div className="w-full md:w-1/2 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 flex flex-col justify-center rounded-2xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 min-h-[300px] scroll-mt-24" id="about">
                    <h1 className="text-center md:text-left font-bold tracking-tight text-4xl bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent mb-6">
                      About Us
                    </h1>
                    <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-base md:text-lg text-center md:text-left mb-6">
                      We are Ultra—specialists in designing and manufacturing
                      precision toroidal transformers and advanced magnetic
                      solutions that exceed current industry standards.
                    </p>
                    <div className="mt-auto text-amber-500 hover:translate-x-2 transition-transform duration-300 cursor-pointer text-center md:text-left">
                      <NavLink to="/about" className="inline-flex items-center gap-2 group">
                        <span className="font-medium text-sm group-hover:text-amber-400 transition-colors">Learn More</span>
                        <FaArrowCircleRight size={24} className="group-hover:text-amber-400 transition-colors" />
                      </NavLink>
                    </div>
                  </div>
                  {/* About Image */}
                  <div className="w-full md:w-1/2 flex items-center justify-center">
                    <img
                      src={w_1}
                      alt="About us"
                      className="w-full h-full min-h-[300px] max-h-[450px] object-cover rounded-2xl shadow-xl border border-slate-200 dark:border-neutral-800"
                    />
                  </div>
                </div>
              </div>
            </section>
            {/* Why Ultra Section */}
            <section>
              <div
                data-aos="fade-up"
                className="mt-20 flex flex-col md:flex-row justify-center items-stretch gap-10 lg:gap-16 px-6 md:px-10 lg:max-w-7xl mx-auto"
              >
                {/* Why Image */}
                <div className="w-full md:w-1/2 flex items-center justify-center">
                  <img
                    src={w_2}
                    alt="Why Ultra"
                    className="w-full h-full min-h-[300px] max-h-[450px] object-cover rounded-2xl shadow-xl border border-slate-200 dark:border-neutral-800"
                  />
                </div>
                {/* Why Text */}
                <div className="w-full md:w-1/2 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 flex flex-col justify-center rounded-2xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 min-h-[300px] scroll-mt-24" id="why" >
                  <h1 className="text-center md:text-left font-bold tracking-tight text-4xl bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent mb-6">
                    Why Ultra
                  </h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-slate-600 dark:text-neutral-400 text-sm md:text-base leading-relaxed">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <p>
                      Maxime, molestiae? Perferendis quia aliquam cum quas
                      reprehenderit.
                    </p>
                    <p>
                      Illum nam eveniet porro consectetur dicta ex error nisi.
                    </p>
                    <p>
                      Ducimus deserunt eum eligendi ipsam magni natus odio.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            {/* Brands Section */}
            <section
              id="clients"
              className="flex flex-col items-center justify-center px-4 py-12 mt-20 scroll-mt-24 border-y border-slate-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/30 backdrop-blur-sm shadow-inner"
            >
              <h2 className="text-xl md:text-3xl font-bold tracking-widest uppercase text-center mb-10 text-slate-700 dark:text-neutral-300">
                Brands That Trust Us
              </h2>
              <div className="w-full max-w-6xl">
                <Swiper
                  modules={[Autoplay]}
                  autoplay={{ delay: 2000, disableOnInteraction: false }}
                  loop={true}
                  spaceBetween={30}
                  slidesPerView={2}
                  breakpoints={{
                    640: { slidesPerView: 3 },
                    768: { slidesPerView: 4 },
                    1024: { slidesPerView: 5 },
                  }}
                  className="px-4"
                >
                  {brands.map((brand, index) => (
                    <SwiperSlide key={index} className="flex justify-center">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="h-20 w-auto transition duration-300"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </section>
            {/* Our Products */}
            <section id="products">
              <div
                className="flex flex-col md:flex-row flex-col-reverse justify-center items-stretch gap-10 lg:gap-16 px-6 md:px-10 mt-20 lg:max-w-7xl mx-auto"
                data-aos="zoom-in"
              >
                {/* Products Text */}
                <div className="w-full md:w-1/2 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 flex flex-col justify-center rounded-2xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 min-h-[300px]">
                  <h1 className="text-center md:text-left font-bold tracking-tight text-4xl bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent mb-6">
                    Sustainability
                  </h1>
                  <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-base md:text-lg text-center md:text-left mb-6">
                    Energy efficiency is at the heart of our designs, and so is our responsibility to the planet. We actively seek materials and processes that minimize environmental impact. Our goal is to power progress without compromising the future.
                  </p>
                  <div className="mt-auto text-amber-500 hover:translate-x-2 transition-transform duration-300 cursor-pointer text-center md:text-left">
                    <NavLink to="/product" className="inline-flex items-center gap-2 group">
                      <span className="font-medium text-sm group-hover:text-amber-400 transition-colors">See Products</span>
                      <FaArrowCircleRight size={24} className="group-hover:text-amber-400 transition-colors" />
                    </NavLink>
                  </div>
                </div>
                {/* Products Image */}
                <div className="w-full md:w-1/2 flex items-center justify-center">
                  <img
                    src={bg}
                    alt="Products"
                    className="w-full h-full min-h-[300px] max-h-[450px] object-cover rounded-2xl shadow-xl border border-slate-200 dark:border-neutral-800"
                  />
                </div>
              </div>
            </section>
            <section>
              <div className="mt-20 mb-20">

                <div
                  className="flex flex-col md:flex-row justify-center items-stretch gap-10 lg:gap-16 px-6 md:px-10 lg:max-w-7xl mx-auto"
                  data-aos="fade-in"
                >
                  {/* About Image */}
                  <div className="w-full md:w-1/2 flex items-center justify-center">
                    <img
                      src={w_3}
                      alt="Collaboration"
                      className="w-full h-full min-h-[300px] max-h-[450px] object-cover rounded-2xl shadow-xl border border-slate-200 dark:border-neutral-800"
                    />
                  </div>
                  {/* About Text */}
                  <div className="w-full md:w-1/2 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 flex flex-col justify-center rounded-2xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 min-h-[300px]" id="collaboration">

                    <h1 className="text-center md:text-left font-bold tracking-tight text-4xl bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent mb-6">
                      Collaboration
                    </h1>
                    <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-base md:text-lg text-center md:text-left">
                      We see our clients not as customers but as partners in innovation. By working closely together, we create tailored magnetic solutions that precisely fit their needs. Collaboration extends to our internal culture too, where teamwork drives our best ideas forward.
                    </p>
                    {/* <div className="text-orange-500 mt-4 hover:translate-x-6 transition duration-300 cursor-pointer text-center md:text-left">
                      <NavLink to="/about">
                        <FaArrowCircleRight size={35} />
                      </NavLink>
                    </div> */}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </>
  );
};

export default Home;
