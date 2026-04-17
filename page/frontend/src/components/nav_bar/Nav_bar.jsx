import Loading from '../../Loading';
import images from '../../../public/images/Logo-removebg-preview[1].png'
import { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import { NavLink } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

const Nav_bar = () => {
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const menuItems = [
    {
      name: "Home",
      path: "/",
      subItems: [
        { label: "About Us", link: "/#about" },
        { label: "Why Ultra", link: "/#why" },
        { label: "Clients", link: "/#clients" }
      ]
    },
    {
      name: "Product",
      path: "/product",
      subItems: [
        { label: "Transformers", link: "/product#transformers" },
        { label: "High Frequency", link: "/product#high-frequency" },
        { label: "Connectors", link: "/product#connectors" }
      ]
    },
    {
      name: "Solution",
      path: "/solution",
      subItems: [
        { label: "Custom Design", link: "/solution#custom-design" },
        { label: "Industrial Solutions", link: "/solution#industrial-solutions" },
        { label: "Medical Field", link: "/solution#medical-field" },
        { label: "Audio Field", link: "/solution#audio-field" },
        { label: "Power Supply", link: "/solution#power-supply" }
      ]
    },
    {
      name: "About Us",
      path: "/about",
      subItems: [
        { label: "Our Mission", link: "/about#mission" },
        { label: "Our Story", link: "/about#story" }
      ]
    },
    {
      name: "Contact Us",
      path: "/contact",
      subItems: [
        { label: "Location", link: "/contact#map" },
        { label: "Details", link: "/contact#details" }
      ]
    },
  ];

  return (
    <div className="relative">
      <div className="fixed top-0 right-0 left-0 z-50 bg-white/90 dark:bg-neutral-950/80 backdrop-blur-md border-b border-slate-200 dark:border-neutral-800 text-slate-900 dark:text-white p-2 transition-all duration-300 shadow-lg shadow-slate-350 dark:shadow-black/20">
        <div className="p-2 flex justify-between items-center px-4 md:px-10 lg:px-40 cursor-pointer">
          {/* Logo */}
          <div className="max-w-sm">
            <NavLink to="/" >
              <img src={images} alt="Logo" className="w-[100px] md:w-[120px] lg:w-[140px] opacity-100 drop-shadow-md" />
            </NavLink>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-6 text-slate-600 dark:text-neutral-300 text-base font-medium relative">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="cursor-pointer relative px-2 py-1 transition-colors duration-300 hover:text-amber-500"
                onMouseEnter={() => setHoveredItem(index)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "text-amber-500 font-semibold" : ""
                  }
                >
                  {item.name}
                </NavLink>

                {/* Dropdown on hover */}
                {hoveredItem === index && item.subItems && (
                  <div className="absolute w-[220px] top-full left-1/2 -translate-x-1/2 pt-4 z-50">
                    <div className="p-2 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700/50 shadow-2xl shadow-slate-200 dark:shadow-black/50 text-slate-700 dark:text-neutral-200 text-sm rounded-lg whitespace-normal transition duration-200">
                      <div className="flex flex-col gap-1">
                        {item.subItems.map((sub, subIndex) => (
                          <HashLink
                            key={subIndex}
                            smooth
                            to={sub.link}
                            className="block px-3 py-2 rounded-md hover:bg-slate-50 dark:hover:bg-neutral-800 hover:text-amber-500 transition-colors duration-200"
                          >
                            {sub.label}
                          </HashLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}

            {/* Theme Toggle Button */}
            <li className="ml-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? (
                  <i className="fa-solid fa-sun text-lg"></i>
                ) : (
                  <i className="fa-solid fa-moon text-lg"></i>
                )}
              </button>
            </li>
          </ul>

          {/* Mobile View Controls */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-amber-400 transition"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <i className="fa-solid fa-sun text-lg"></i> : <i className="fa-solid fa-moon text-lg"></i>}
            </button>
            <button
              className="p-2 rounded text-slate-800 dark:text-neutral-300 hover:text-amber-500 transition"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* --- Mobile Menu & Backdrop --- */}
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[90] transition-opacity duration-300"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white dark:bg-neutral-950 border-r border-slate-200 dark:border-neutral-800 text-slate-800 dark:text-neutral-200 transform transition-transform duration-300 ease-in-out z-[100] shadow-[15px_0_40px_rgba(0,0,0,0.2)] dark:shadow-[15px_0_40px_rgba(0,0,0,0.8)] flex flex-col ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 flex justify-between items-center border-b border-slate-200 dark:border-neutral-800">
          <span className="font-bold text-lg text-amber-500 tracking-tight">Menu</span>
          <button
            className="p-2 rounded-lg bg-slate-50 dark:bg-neutral-900 text-slate-500 dark:text-neutral-400 hover:text-slate-800 dark:hover:text-neutral-100 transition shadow-sm"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ul className="flex flex-col gap-2 p-4 overflow-y-auto w-full">
          {menuItems.map((item, index) => (
            <li key={index} className="w-full">
              <NavLink
                to={item.path}
                className={({ isActive }) => `block px-4 py-3 rounded-xl transition-all duration-300 ${isActive ? "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-500 font-semibold shadow-sm" : "hover:bg-slate-50 dark:hover:bg-neutral-900"}`}
                onClick={() => setOpen(false)}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default Nav_bar;
