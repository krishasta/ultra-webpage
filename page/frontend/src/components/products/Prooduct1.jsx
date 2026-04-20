import { NavLink, useLocation, useParams } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchCsvData } from "../../utils/csvLoader";
import Loading from "../../Loading";

export default function Prooduct1() {
  const { id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(location.state);
  const [loading, setLoading] = useState(!location.state);

  useEffect(() => {
    const loadProduct = async () => {
      if (!product) {
        try {
          const data = await fetchCsvData("Product.csv");
          const found = data.find((p) => p.id === id);
          if (found) {
            setProduct({
              ...found,
              id: parseInt(found.id),
              types: found.types ? JSON.parse(found.types) : [],
              specs: found.specs ? JSON.parse(found.specs) : {}
            });
          }
          setLoading(false);
        } catch (error) {
          console.error("Error fetching product:", error);
          setLoading(false);
        }
      }
    };
    loadProduct();
    AOS.init({ duration: 1000, once: true });
  }, [id, product]);

  const [selectedModel, setSelectedModel] = useState(null);

  useEffect(() => {
    setSelectedModel(null);
  }, [product?.id]);

  if (loading) return <Loading />;

  if (!product) {
    return <h1 className="text-center mt-20 text-xl">Product not found</h1>;
  }

  const displayData = selectedModel || product;

  return (
    <div
      className="flex flex-col items-center pt-32 pb-16 p-6 sm:p-10 relative min-h-screen transition-colors duration-300"
      data-aos="fade-in"
    >
      {/* Back button */}
      <div className="absolute top-24 left-5 lg:left-10 p-3 cursor-pointer z-10 transition-transform hover:-translate-x-2">
        <NavLink to="/product">
          <FaArrowAltCircleLeft size={45} className="text-amber-500 hover:text-amber-400 drop-shadow-md transition-colors" />
        </NavLink>
      </div>

      {/* Title Section */}
      <div className="w-full max-w-7xl mt-14 text-center lg:text-left flex flex-col sm:flex-row items-center sm:items-baseline gap-4">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 drop-shadow-sm">
          {displayData.name}
        </h1>

        <div className="h-1.5 w-24 bg-amber-500 mt-4 mx-auto lg:mx-0 rounded-full sm:hidden"></div>
      </div>
      <div className="h-1.5 w-24 bg-amber-500 mt-4 mx-auto lg:mx-0 rounded-full hidden sm:block"></div>

      {/* Main Content Container */}
      <div className="flex flex-col mt-5 lg:flex-row items-stretch justify-center gap-12 w-full max-w-7xl">

        {/* Left Side: Product Details Card */}
        <div className="lg:w-1/2 flex flex-col bg-white dark:bg-neutral-900/40 backdrop-blur-xl border border-slate-200 dark:border-neutral-700/50 rounded-3xl shadow-2xl p-8 transition-all hover:shadow-amber-500/5">
          <div className="flex flex-col items-center justify-center mb-8 relative">
            <img
              src={displayData.img}
              alt={displayData.name}
              className="w-full max-w-md h-auto aspect-square object-contain rounded-2xl bg-slate-50 dark:bg-neutral-800/50 p-4 border border-slate-100 dark:border-neutral-800 shadow-inner transition-opacity duration-300"
            />
          </div>

          <div className="flex-1 flex flex-col mt-4">
            <h3 className="text-xl font-bold text-slate-800 dark:text-neutral-100 mb-4">About this product</h3>
            <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-lg mb-10 transition-opacity duration-300">
              {displayData.desc || product.desc || "We specialize in manufacturing high-quality toroidal transformers and magnetic components tailored to your specific technical requirements."}
            </p>

            <div className="mt-auto">
              <HashLink smooth to="/contact#contact-form" className="inline-block w-full text-center sm:w-auto px-10 py-4 bg-amber-500 text-neutral-950 font-bold rounded-2xl hover:bg-amber-400 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-amber-500/20 active:scale-95">
                Discuss with  <i className="fa-solid fa-arrow-right ml-2"></i>
              </HashLink>
            </div>
          </div>
        </div>

        {/* Right Side: Technical Specifications */}
        {displayData.specs && (
          <div className="lg:w-1/2 flex flex-col" data-aos="fade-up">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-neutral-100 uppercase tracking-widest whitespace-nowrap">Technical Specifications</h2>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-amber-500/50 to-transparent"></div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-neutral-800 shadow-2xl bg-white dark:bg-neutral-900/20 backdrop-blur-md">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <tbody className="transition-opacity duration-300">
                    {Object.entries(displayData.specs).map(([key, value], idx) => (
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

      {/* Product Types Section */}
      {product.types && product.types.length > 0 && (
        <div className="w-full max-w-7xl mt-20" data-aos="fade-up">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-neutral-100 tracking-widest whitespace-nowrap">Available Models</h2>
            <div className="h-[2px] flex-1 bg-gradient-to-r from-amber-500/50 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {product.types.map((type, idx) => {
              const isSelected = selectedModel?.name === type.name;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedModel(type);
                    window.scrollTo({ top: 150, behavior: 'smooth' });
                  }}
                  className={`flex flex-col bg-white dark:bg-neutral-900/60 backdrop-blur-md border ${isSelected ? 'border-amber-500 shadow-amber-500/30 ring-1 ring-amber-500/50' : 'border-slate-200 dark:border-neutral-700/50'} rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/20 hover:border-amber-400 transition-all duration-500 overflow-hidden group cursor-pointer`}
                >
                  <div className="w-full h-56 bg-slate-50 dark:bg-neutral-800/50 p-6 flex items-center justify-center border-b border-slate-100 dark:border-neutral-800 relative">
                    <img src={type.img} alt={type.name} className="max-w-full max-h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500" />
                    {isSelected && (
                      <div className="absolute top-3 right-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">Viewing</div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className={`text-xl font-bold text-center mb-3 transition-colors ${isSelected ? 'text-amber-500' : 'text-slate-800 dark:text-neutral-100'}`}>{type.name}</h3>
                    {type.desc && (
                      <p className="text-sm text-slate-600 dark:text-neutral-400 text-center mb-4 flex-grow">{type.desc}</p>
                    )}
                    {type.specs && (
                      <div className="w-full mt-auto pt-4 border-t border-slate-100 dark:border-neutral-800">
                        <ul className="space-y-2">
                          {Object.entries(type.specs).map(([k, v]) => (
                            <li key={k} className="flex justify-between text-sm">
                              <span className="font-semibold text-slate-700 dark:text-neutral-300 mr-4">{k}</span>
                              <span className="text-slate-600 dark:text-amber-500/90 text-right">{v}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>


  );
}
