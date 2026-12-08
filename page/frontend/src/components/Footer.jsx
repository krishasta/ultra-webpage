import React from "react";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-slate-50 dark:bg-neutral-950 text-slate-600 dark:text-neutral-300 py-12 px-6 border-t border-slate-200 dark:border-neutral-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
        
        {/* Logo / Title */}
        <div className="flex flex-col items-center sm:items-start">
          <h1 className="text-3xl font-bold text-amber-500 tracking-wide drop-shadow-sm">Ultra</h1>
          <p className="mt-3 text-slate-500 dark:text-neutral-400 text-sm max-w-xs leading-relaxed">
            The trust is our courage. Empowering advanced magnetic solutions for a sustainable future.
          </p>
        </div>

        {/* Menu */}
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-neutral-100 mb-4 tracking-wide">Quick Links</h2>
          <ul className="space-y-3 w-full sm:w-auto">
            <NavLink to="/" className={({isActive}) => isActive ? "text-amber-500" : ""}> 
              <li className="hover:text-amber-500 hover:translate-x-1 transition-all duration-300 cursor-pointer text-sm">Home</li>
            </NavLink>
            <NavLink to='/product' className={({isActive}) => isActive ? "text-amber-500" : ""}>
              <li className="hover:text-amber-500 hover:translate-x-1 transition-all duration-300 cursor-pointer text-sm">Products</li>
            </NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? "text-amber-500" : ""}>  
              <li className="hover:text-amber-500 hover:translate-x-1 transition-all duration-300 cursor-pointer text-sm">About Us</li>
            </NavLink>
            <NavLink to="/contact" className={({isActive}) => isActive ? "text-amber-500" : ""}>
              <li className="hover:text-amber-500 hover:translate-x-1 transition-all duration-300 cursor-pointer text-sm">Contact Us</li>
            </NavLink>
          </ul>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center sm:items-start">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-neutral-100 mb-4 tracking-wide">Contact</h2>
          <ul className="space-y-3 w-full sm:w-auto">
            <li className="flex items-center justify-center sm:justify-start gap-3 text-sm hover:text-neutral-100 transition-colors">
              <i className="fa-solid fa-business-time text-amber-500 w-5 text-center"></i>
              Mon - Sat: 9am - 6pm
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-3 text-sm hover:text-amber-500 transition-colors">
              <i className="fa-solid fa-phone text-amber-500 w-5 text-center"></i>
              <a href="tel:+919342245655">+91 9342245655</a>
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-3 text-sm hover:text-amber-500 transition-colors">
              <i className="fa-solid fa-envelope text-amber-500 w-5 text-center"></i>
              <a href="mailto:ashok@ultra-power.in">ashok@ultra-power.in</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200 dark:border-neutral-800/50 mt-12 pt-6 text-center text-slate-500 dark:text-neutral-500 text-xs">
        © {new Date().getFullYear()} Ultra Advanced Magnetic Solutions. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
