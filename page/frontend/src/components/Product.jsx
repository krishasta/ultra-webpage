import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchCsvData } from "../utils/csvLoader";
import Loading from "../Loading";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchCsvData("Product.csv");
        const parsedProducts = data.map(item => ({
          ...item,
          id: parseInt(item.id),
          types: item.types ? JSON.parse(item.types) : [],
          specs: item.specs ? JSON.parse(item.specs) : {}
        }));
        setProducts(parsedProducts);
        setLoading(false);
      } catch (error) {
        console.error("Error loading products:", error);
        setLoading(false);
      }
    };

    loadProducts();
    AOS.init({ duration: 1000, once: true });
  }, []);

  if (loading) return <Loading />;

  const categories = ["Transformers", "High Frequency", "Connectors"];


  return (
    <>
      <div className="relative min-h-screen pt-24 pb-12 transition-colors duration-300">
        <h1 className="page-heading mb-12">
          Our Products
        </h1>

        {categories.map((category) => {
          const categoryProducts = products.filter((p) => p.category === category);
          const sectionId = category.toLowerCase().replace(/\s+/g, '-');
          
          if (categoryProducts.length === 0) return null;

          return (
            <div key={category} id={sectionId} className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 scroll-mt-24">
              <h2 className="text-3xl font-extrabold text-slate-800 dark:text-neutral-100 mb-8 border-b-2 border-amber-500/30 pb-2 inline-block">
                {category}
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 animation-fadeIn">
                {categoryProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col items-center p-5 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500 group relative"
                  >
                    <div className="relative w-full rounded-xl overflow-hidden shadow-md" data-aos="fade-up">
                      <img src={item.img} alt={item.name} className="w-full h-auto object-cover rounded-xl" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/70 backdrop-blur-md rounded-xl p-4">
                        <NavLink
                          to={`/pro/${item.id}`}
                          state={item}
                          className="px-6 py-2 bg-amber-500 text-neutral-950 font-semibold rounded-lg shadow-md hover:bg-amber-400 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all duration-300"
                        >
                          Read more
                        </NavLink>
                      </div>
                    </div>
                    <div className="text-center mt-5 w-full">
                      <h1 className="text-lg font-semibold text-slate-800 dark:text-neutral-200 truncate">{item.name}</h1>
                    </div>

                    {/* Sub-cards on Hover */}
                    {item.types && item.types.length > 0 && (
                      <div className="w-full flex flex-row gap-3 max-h-0 opacity-0 overflow-x-auto hide-scrollbar group-hover:mt-5 group-hover:max-h-[500px] group-hover:opacity-100 transition-all duration-500 ease-in-out pb-2">
                         {item.types.map((type, idx) => (
                           <div key={idx} className="flex-1 min-w-[100px] flex flex-col items-center p-2 bg-white dark:bg-neutral-900/60 rounded-2xl shadow-md border border-slate-200 dark:border-neutral-700/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/20 hover:border-amber-400 transition-all duration-300 cursor-pointer">
                             <div className="w-full h-16 mb-2 rounded-lg overflow-hidden flex items-center justify-center relative shadow-sm">
                               <img src={type.img} alt={type.name} className="w-full h-full object-cover" />
                             </div>
                             <span className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-neutral-200 text-center leading-tight line-clamp-2">{type.name}</span>
                           </div>
                         ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
