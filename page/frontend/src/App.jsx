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

          {/* Large Premium 4-Box Logo styled as an Attractive Half Background */}
          {!isHome && (
            <div className="fixed top-1/2 right-0 translate-x-1/4 -translate-y-1/2 z-[-1] pointer-events-none opacity-[0.25] dark:opacity-[0.30] select-none">

              {/* Soft ambient glow behind the logo structure */}
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-cyan-500/20 blur-[100px] rounded-full scale-150 animate-pulse" style={{ animationDuration: '8s' }}></div>

              <div className="relative grid grid-cols-2 gap-4 md:gap-8 lg:gap-10 scale-[1.5] sm:scale-[2] md:scale-[3] lg:scale-[4] origin-right rotate-[1deg] drop-shadow-[0_20px_30px_rgba(0,0,0,0.15)]">
                {/* Light gradient for the rest of the logo boxes */}
                <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-amber-100 via-amber-300 to-amber-500  border-[1px] border-white/50 dark:border-white/20 shadow-[inset_0_2px_15px_rgba(255,255,255,0.8)] opacity-90"></div>
                {/* Light gradient */}
                <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-amber-100 via-amber-300 to-amber-500  border-[1px] border-white/50 dark:border-white/20 shadow-[inset_0_2px_15px_rgba(255,255,255,0.8)] opacity-90 transform -translate-y-2"></div>
                {/* Light gradient */}
                <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-amber-100 via-amber-300 to-amber-500  border-[1px] border-white/50 dark:border-white/20 shadow-[inset_0_2px_15px_rgba(255,255,255,0.8)] opacity-90 transform translate-x-1"></div>
                {/* Dark blue gradient for the single blue box */}
                <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-cyan-600 via-blue-700 to-indigo-900  border-[1px] border-blue-400/50 dark:border-white/10 shadow-[inset_0_2px_15px_rgba(255,255,255,0.4)] opacity-95 transform translate-x-3 -translate-y-1"></div>
              </div>
            </div>
          )}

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
