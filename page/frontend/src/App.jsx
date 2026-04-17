import { Outlet, useLocation } from "react-router-dom"
import Footer from './components/Footer'
import Nav_bar from './components/nav_bar/Nav_bar'
import { useEffect, useState } from "react"
import "@fortawesome/fontawesome-free/css/all.min.css";
import Loading from "./Loading"

const App = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const isHome = location.pathname === "/";

  return (
    <>
      {loading ? (<Loading />) :
        (<div className="relative min-h-screen z-0 overflow-hidden bg-slate-50 dark:bg-neutral-950">

          <Nav_bar />
          <Outlet />
          <Footer />

          {/* Floating WhatsApp Button */}
          <a
            href="https://wa.me/919360515989"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-20 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-lg hover:scale-110 hover:shadow-xl hover:bg-[#20ba59] transition-all duration-300 pointer-events-auto"
            aria-label="Chat on WhatsApp"
          >
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>)}
    </>
  )
}

export default App
