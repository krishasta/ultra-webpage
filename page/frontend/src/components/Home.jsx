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
    { name: "Vorwerk", logo: "/public/images/1.png" },
    { name: "Jabil", logo: "/public/images/1.png" },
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
          <div className="bg-yellow-50 relative mt-10">
            <Carousel />
          </div>

          {/* About Section */}
          <div className="bg-[linear-gradient(210deg,#000000,#00c6ff)] bg-[length:200%_200%] bg-no-repeat bg-center w-full py-10 animate-gradient-flow">
            <section>
              <div className="mt-3">
                <div
                  className="flex flex-col md:flex-row justify-center items-center gap-8 px-4"
                  data-aos="fade-in"
                >
                  {/* About Text */}
                  <div className="w-full md:w-1/2 lg:max-w-lg p-6 bg-black/30 rounded-lg shadow-lg hover:shadow-orange-900 min-h-[250px] sm:min-h-[350px] md:min-h-[300px] scroll-mt-24 "  id="about">
                    <h1
                      className="text-center underline text-2xl text-[#F5F7FA] mb-3"
                
                    >
                      About Us
                    </h1>
                    <p className="text-[#E0E0E0] leading-loose text-base md:text-lg">
                      We are Ultra—specialists in designing and manufacturing
                      precision toroidal transformers and advanced magnetic
                      solutions that exceed current industry standards.
                    </p>
                    <div className="text-orange-500 mt-4 hover:translate-x-6 transition duration-300 cursor-pointer text-center md:text-left">
                      <NavLink to="/about">
                        <FaArrowCircleRight size={35} />
                      </NavLink>
                    </div>
                  </div>
                  {/* About Image */}
                  <div className="w-full md:w-1/2 lg:max-w-lg">
                    <img
                      src={w_1}
                      alt="About us"
                      className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </section>
            {/* Why Ultra Section */}
            <section>
              <div
                data-aos="fade-up"
                className="mt-12 flex flex-col md:flex-row justify-center items-center gap-8 px-4"
              >
                {/* Why Image */}
                <div className="w-full md:w-1/2 lg:max-w-lg">
                  <img
                    src={w_2}
                    alt="Why Ultra"
                    className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover rounded-lg"
                  />
                </div>
                {/* Why Text */}
                <div className="w-full md:w-1/2 lg:max-w-lg p-6 shadow-lg bg-black/30 rounded-lg hover:shadow-orange-900 min-h-[250px] sm:min-h-[300px] md:min-h-[300px] scroll-mt-24"  id="why" >
                  <h1
                    className="text-center underline mb-4 text-2xl text-white "
                   
                  >
                    Why Ultra
                  </h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#E0E0E0] text-sm md:text-base">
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
              className="flex flex-col items-center justify-center px-2 shadow-2xl shadow-blur-200  text-white py-4 mt-10 scroll-mt-24"
            >
              <h2 className="text-xl md:text-2xl font-semibold tracking-wide uppercase text-center mb-8 underline">
                Brands That Trust Us
              </h2>
              <div className="w-full max-w-4xl">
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
                className="flex flex-col md:flex-row justify-center items-center gap-8 px-4 mt-10 "
                data-aos="zoom-in"
              >
                {/* Products Text */}
                <div className="w-full md:w-1/2 lg:max-w-lg p-6 bg-black/30 rounded-lg shadow-lg hover:shadow-orange-900 min-h-[250px] sm:min-h-[300px] md:min-h-[300px]">
                  <h1 className="text-center underline text-2xl text-[#F5F7FA] mb-3">
                    Sustainability
                  </h1>
                  <p className="text-[#E0E0E0] leading-relaxed text-base md:text-lg">
                    Energy efficiency is at the heart of our designs, and so is our responsibility to the planet. We actively seek materials and processes that minimize environmental impact. Our goal is to power progress without compromising the future.
                  </p>
                  <div className="text-orange-500 mt-4 hover:translate-x-6 transition duration-300 cursor-pointer text-center md:text-left">
                    <NavLink to="/product">
                      <FaArrowCircleRight size={35} />
                    </NavLink>
                  </div>
                </div>
                {/* Products Image */}
                <div className="w-full md:w-1/2 lg:max-w-lg">
                  <img
                    src={bg}
                    alt="Products"
                    className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover rounded-lg"
                  />
                </div>
              </div>  
            </section>
            <section>
              <div className="mt-3">

                <div
                  className="flex flex-col md:flex-row justify-center items-center gap-8 px-4"
                  data-aos="fade-in"
                >
                  {/* About Image */}
                  <div className="w-full md:w-1/2 lg:max-w-lg ">
                    <img
                      src={w_3}
                      alt="About us"
                      className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover rounded-lg"
                    />
                  </div>
                  {/* About Text */}
                  <div className="w-full md:w-1/2 lg:max-w-lg p-6 bg-black/30 rounded-lg shadow-lg hover:shadow-orange-900 min-h-[250px] sm:min-h-[350px] md:min-h-[200px]">

                    <h1
                      className="text-center underline text-2xl text-[#F5F7FA] mb-3"
                      id="about"
                    >
                      Collaboration
                    </h1>
                    <p className="text-[#E0E0E0] leading-loose text-base md:text-lg">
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
