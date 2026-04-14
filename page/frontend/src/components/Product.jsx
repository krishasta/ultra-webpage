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
      <div className="bg-slate-50 dark:bg-neutral-950 min-h-screen pt-24 pb-12 transition-colors duration-300">
        <h1 className="text-center font-bold tracking-tight text-4xl bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent mb-12">
          Our Products
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto px-6 lg:px-8 animation-fadeIn">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center p-5 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500"
            >
              <div className="relative group w-full rounded-xl overflow-hidden shadow-md" data-aos="fade-up">
                <img src={item.img} alt={item.name} className="w-full h-auto object-cover rounded-xl" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/60 backdrop-blur-sm rounded-xl">
                  <NavLink
                    to={`/pro/${item.id}`}
                    state={item}
                    className="px-6 py-2 bg-amber-500 text-neutral-950 font-semibold rounded-lg shadow-md hover:bg-amber-400 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all duration-300"
                  >
                    Read more
                  </NavLink>
                </div>
              </div>
              <div className="text-center mt-5">
                <h1 className="text-lg font-semibold text-slate-800 dark:text-neutral-200">{item.name}</h1>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
