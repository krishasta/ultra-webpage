import { NavLink, useLocation, useParams } from "react-router-dom";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import products from "../../data/product"; // ✅ shared data

export default function Prooduct1() {
  const { id } = useParams();
  const location = useLocation();

  // Try state first (from NavLink)
  let product = location.state;

  // If no state, find by id
  if (!product) {
    product = products.find((p) => p.id === Number(id));
  }

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  if (!product) {
    return <h1 className="text-center mt-20 text-xl">Product not found</h1>;
  }

  return (
    <div
      className="flex flex-col items-center pt-32 pb-16 bg-slate-50 dark:bg-neutral-950 p-6 sm:p-10 relative min-h-screen transition-colors duration-300"
      data-aos="fade-in"
    >
      {/* Back button */}
      <div className="absolute top-24 left-5 lg:left-10 p-3 cursor-pointer z-10 transition-transform hover:-translate-x-2">
        <NavLink to="/product">
          <FaArrowAltCircleLeft size={45} className="text-amber-500 hover:text-amber-400 drop-shadow-md transition-colors" />
        </NavLink>
      </div>

      {/* Title Section */}
      <div className="w-full max-w-7xl mb-16 text-center lg:text-left">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 drop-shadow-sm">
          {product.name}
        </h1>
        <div className="h-1.5 w-24 bg-amber-500 mt-4 mx-auto lg:mx-0 rounded-full"></div>
      </div>

      {/* Main Content Container */}
      <div className="flex flex-col lg:flex-row items-stretch justify-center gap-12 w-full max-w-7xl">

        {/* Left Side: Product Details Card */}
        <div className="lg:w-1/2 flex flex-col bg-white dark:bg-neutral-900/40 backdrop-blur-xl border border-slate-200 dark:border-neutral-700/50 rounded-3xl shadow-2xl p-8 transition-all hover:shadow-amber-500/5">
          <div className="flex flex-col items-center justify-center mb-8">
            <img
              src={product.img}
              alt={product.name}
              className="w-full max-w-md h-auto aspect-square object-contain rounded-2xl bg-slate-50 dark:bg-neutral-800/50 p-4 border border-slate-100 dark:border-neutral-800 shadow-inner"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-slate-800 dark:text-neutral-100 mb-4">About this product</h3>
            <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-lg mb-10">
              {product.desc || "We specialize in manufacturing high-quality toroidal transformers and magnetic components tailored to your specific technical requirements."}
            </p>

            {/* <div className="mt-auto">
              <button className="w-full sm:w-auto px-10 py-4 bg-amber-500 text-neutral-950 font-bold rounded-2xl hover:bg-amber-400 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-amber-500/20 active:scale-95">
                Request Quotation
              </button>
            </div> */}
          </div>
        </div>

        {/* Right Side: Technical Specifications */}
        {product.specs && (
          <div className="lg:w-1/2 flex flex-col" data-aos="fade-up">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-neutral-100 uppercase tracking-widest whitespace-nowrap">Technical Specifications</h2>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-amber-500/50 to-transparent"></div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-neutral-800 shadow-2xl bg-white dark:bg-neutral-900/20 backdrop-blur-md">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value], idx) => (
                      <tr
                        key={key}
                        className={`group transition-colors duration-300 ${idx % 2 === 0 ? 'bg-slate-50/50 dark:bg-neutral-800/20' : 'bg-transparent'}`}
                      >
                        <td className="py-5 px-8 font-semibold text-slate-700 dark:text-amber-500/90 w-2/5 border-b border-slate-100 dark:border-neutral-800/50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                          {key}
                        </td>
                        <td className="py-5 px-8 text-slate-600 dark:text-neutral-300 border-b border-slate-100 dark:border-neutral-800/50">
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* <div className="mt-8 flex items-start gap-3 bg-amber-500/5 p-4 rounded-2xl border border-amber-500/10">
              <span className="text-amber-500 mt-1">i</span>
              <p className="text-sm text-slate-500 dark:text-neutral-400 italic">
                Custom specifications are available upon request to meet your specific project needs. Please contact our engineering team for more information.
              </p>
            </div> */}
          </div>
        )}
      </div>
    </div>


  );
}
