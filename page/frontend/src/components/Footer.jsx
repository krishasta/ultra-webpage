import React from "react";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
        
        {/* Logo / Title */}
        <div>
          <h1 className="text-2xl font-bold text-orange-500">Ultra</h1>
          <p className="mt-2 text-gray-400">
            The trust is our courage
          </p>
        </div>

        {/* Menu */}
        <div>
          <h2 className="text-lg font-semibold underline mb-3">Menu</h2>
          <ul className="space-y-2">
            <NavLink to="/"> <li className="hover:text-orange-400 cursor-pointer">Home</li></NavLink>
            <NavLink to='/product'><li className="hover:text-orange-400 cursor-pointer">Products</li></NavLink>
            <NavLink to="/about">  <li className="hover:text-orange-400 cursor-pointer">About Us</li></NavLink>
            <NavLink to="/contact"><li className="hover:text-orange-400 cursor-pointer">Contact Us</li></NavLink>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold underline mb-3">Contact</h2>
          <ul className="space-y-2">
            <li className="flex items-center justify-center sm:justify-start gap-2">
              <i className="fa-solid fa-business-time text-orange-400"></i>
              Mon - Sat: 9am - 6pm
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-2">
              <i className="fa-solid fa-phone text-orange-400"></i>
              +91 3662 6266
            </li>
            <li className="flex items-center justify-center sm:justify-start gap-2">
              <i className="fa-solid fa-envelope text-orange-400"></i>
              @company.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} MyCompany. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
