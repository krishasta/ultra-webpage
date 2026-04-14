import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import products from "../data/product.js"; 

export default function Product() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <h1 className="text-white mt-10 text-center text-2xl font-bold">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 bg-[linear-gradient(210deg,#000000,#00c6ff)] p-10 animation-fadeIn">
        {products.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center p-3 border-2 border-sky-500 rounded-lg shadow-xl hover:shadow-orange-600 hover:border-black hover:-translate-y-6 transition-all duration-300"
          >
            <div className="relative group w-full max-w-sm" data-aos="fade-up">
              <img src={item.img} alt={item.name} className="w-full rounded-lg" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/50 rounded-lg">
                <NavLink
                  to={`/pro/${item.id}`}
                  state={item}
                  className="border px-4 py-2 bg-orange-600 text-white rounded-md shadow-md hover:bg-orange-700 transition"
                >
                  Read more
                </NavLink>
              </div>
            </div>  
            <div className="text-center underline mt-3 text-white">
              <h1>{item.name}</h1>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
