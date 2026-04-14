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
      className="flex flex-col items-center justify-center mt-20 bg-[linear-gradient(210deg,#000000,#00c6ff)] p-6 sm:p-10 relative"
      data-aos="fade-in-fast"
    >
      {/* Back button */}
      <div className="absolute top-5 left-5 p-3 cursor-pointer">
        <NavLink to="/product">
          <FaArrowAltCircleLeft size={45} className="text-orange-500" />
        </NavLink>
      </div>

      {/* Product Name */}
      <h1 className="text-2xl sm:text-3xl font-bold mt-4 text-center text-white">
        {product.name}
      </h1>

      {/* Product Card */}
      <div className="flex flex-col items-center border-2 border-white rounded-xl shadow-xl p-6 mt-6 max-w-5xl w-full">
        <img
          src={product.img}
          alt={product.name}
          className="lg:w-[500px] sm:w-80 rounded-lg shadow-md border-2 border-gray-300"
        />
        <p className="p-10 sm:mt-0 text-gray-200 text-center">
          {product.desc || "No description available"}
        </p>
      </div>
    </div>
  );
}
