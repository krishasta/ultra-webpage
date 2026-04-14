import Loading from '../../Loading';
import images from '../../../public/images/Logo-removebg-preview[1].png'
import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

const Nav_bar = () => {
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null); 
  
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
        { label: "Pro1", link: "/pro/1" },
    { label: "Pro2", link: "/pro/2" },
    { label: "Pro3", link: "/pro/3" },
    { label: "Pro4", link: "/pro/4" }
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
      <div className="fixed top-0 right-0 left-0 z-50 bg-[linear-gradient(210deg,#00c6ff,#000000)] text-white p-2">
        <div className="p-2 flex justify-between items-center px-4 md:px-10 lg:px-40 cursor-pointer">
          {/* Logo */}
          <div className="max-w-sm">
            <NavLink to="/" >
              <img src={images} alt="Logo" className="w-[100px] md:w-[120px] lg:w-[140px] opacity-100" />
            </NavLink>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 text-white text-lg relative">
            {menuItems.map((item, index) => (
              <li
                key={index}
                className="cursor-pointer relative px-2 py-1 rounded hover:bg-orange-600 p-2 transition"
                onMouseEnter={() => setHoveredItem(index)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "underline text-orange-600" : ""
                  }
                >
                  {item.name}
                </NavLink>

                {/* Dropdown on hover */}
                {hoveredItem === index && item.subItems && (
                  <div className="absolute w-[200px] h-auto top-full left-1/2 -translate-x-1/2 mt-2 px-4 py-2 bg-orange-400 text-black text-sm rounded shadow-lg whitespace-normal transition duration-150">
                    <div className="text-center">
                      {item.subItems.map((sub, subIndex) => (
                        <HashLink
                          key={subIndex}
                          smooth
                          to={sub.link}
                          className="block p-2 hover:bg-blue-400 hover:rounded-xl"
                        >
                          {sub.label}
                        </HashLink>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded hover:bg-cyan-700 transition"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-[#004E65] text-white transform transition-transform duration-300 ease-in-out z-40 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-4 flex justify-between items-center border-b border-cyan-700">
            <span className="font-bold">Menu</span>
            <button
              className="p-2 rounded hover:bg-cyan-700 transition"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col gap-4 p-4">
            {menuItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? "underline" : "")}
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {open && (
          <div
            className="fixed inset-0 bg-black/50 z-30"
            onClick={() => setOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Nav_bar;
