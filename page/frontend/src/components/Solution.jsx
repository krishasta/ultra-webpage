import React from 'react';
import { NavLink } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

import img1 from "../../public/images/IMG_9907.JPG"; 
import img2 from "../../public/images/IMG_9897.JPG"; 
import img3 from "../../public/images/IMG_9910.JPG"; 
import img4 from "../../public/images/IMG_9911.JPG"; 
import img5 from "../../public/images/IMG_9926.JPG";

const Solution = () => {
  return (
    <div className="w-full min-h-screen py-32 px-6 md:px-12 lg:px-24 flex items-center justify-center">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h1 className="page-heading mb-6">
          Enterprise Solutions
        </h1>
        <p className="text-slate-600 dark:text-neutral-400 text-lg md:text-xl max-w-3xl text-center mb-16 leading-relaxed">
          Ultra provides state-of-the-art engineering solutions tailored for high-frequency transformers, heavy-duty inductors, and specialized connectors. Discover how our custom designs power the next generation of hardware.
        </p>
        
        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          
          {/* Solution Card 1: Custom Design */}
          <div className="flex flex-col bg-white/70 dark:bg-neutral-900/50 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 group scroll-mt-32 overflow-hidden" id="custom-design">
            <div className="w-full h-48 bg-slate-200 dark:bg-neutral-800 relative overflow-hidden">
               <img src={img1} alt="Custom Design" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
               <div className="absolute bottom-4 left-6 w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                 <i className="fa-solid fa-pen-ruler"></i>
               </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-neutral-200 mb-4">Custom Design</h3>
              <p className="text-slate-600 dark:text-neutral-400 mb-8 flex-grow leading-relaxed">
                Tailored magnetic components engineered precisely to your unique specifications. From prototyping to full-scale manufacturing, we build exactly what your application requires.
              </p>
              <HashLink smooth to="/contact#contact-form" className="text-amber-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all mt-auto">
                Discuss with us <i className="fa-solid fa-arrow-right"></i>
              </HashLink>
            </div>
          </div>

          {/* Solution Card 2: Industrial Solution */}
          <div className="flex flex-col bg-white/70 dark:bg-neutral-900/50 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 group scroll-mt-32 overflow-hidden" id="industrial-solutions">
            <div className="w-full h-48 bg-slate-200 dark:bg-neutral-800 relative overflow-hidden">
               <img src={img2} alt="Industrial Solutions" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
               <div className="absolute bottom-4 left-6 w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 group-hover:-rotate-3 transition-all">
                 <i className="fa-solid fa-industry"></i>
               </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-neutral-200 mb-4">Industrial Solutions</h3>
              <p className="text-slate-600 dark:text-neutral-400 mb-8 flex-grow leading-relaxed">
                Ruggedized transformers and inductors designed to withstand extreme temperatures, vibrations, and continuous heavy-duty cycles in factory automation.
              </p>
              <HashLink smooth to="/contact#contact-form" className="text-cyan-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all mt-auto">
                Discuss with us <i className="fa-solid fa-arrow-right"></i>
              </HashLink>
            </div>
          </div>

          {/* Solution Card 3: Medical Field */}
          <div className="flex flex-col bg-white/70 dark:bg-neutral-900/50 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 group scroll-mt-32 overflow-hidden" id="medical-field">
            <div className="w-full h-48 bg-slate-200 dark:bg-neutral-800 relative overflow-hidden">
               <img src={img3} alt="Medical Field" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
               <div className="absolute bottom-4 left-6 w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                 <i className="fa-solid fa-heart-pulse"></i>
               </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-neutral-200 mb-4">Medical Field</h3>
              <p className="text-slate-600 dark:text-neutral-400 mb-8 flex-grow leading-relaxed">
                High-precision, medical-grade components ensuring absolute safety, galvanic isolation, and uncompromising reliability for critical healthcare equipment.
              </p>
              <HashLink smooth to="/contact#contact-form" className="text-blue-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all mt-auto">
                Discuss with us <i className="fa-solid fa-arrow-right"></i>
              </HashLink>
            </div>
          </div>

          {/* Solution Card 4: Audio Field */}
          <div className="flex flex-col bg-white/70 dark:bg-neutral-900/50 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 group scroll-mt-32 overflow-hidden" id="audio-field">
            <div className="w-full h-48 bg-slate-200 dark:bg-neutral-800 relative overflow-hidden">
               <img src={img4} alt="Audio Field" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
               <div className="absolute bottom-4 left-6 w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 group-hover:-rotate-3 transition-all">
                 <i className="fa-solid fa-headphones-simple"></i>
               </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-neutral-200 mb-4">Audio Field</h3>
              <p className="text-slate-600 dark:text-neutral-400 mb-8 flex-grow leading-relaxed">
                Audiophile-grade audio transformers providing ultra-linear frequency response, exceptional noise rejection, and minimal distortion for high-end sound systems.
              </p>
              <HashLink smooth to="/contact#contact-form" className="text-purple-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all mt-auto">
                Discuss with us <i className="fa-solid fa-arrow-right"></i>
              </HashLink>
            </div>
          </div>

          {/* Solution Card 5: Power Supply & UPS */}
          <div className="flex flex-col bg-white/70 dark:bg-neutral-900/50 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 group md:col-span-2 lg:col-span-1 scroll-mt-32 overflow-hidden" id="power-supply">
            <div className="w-full h-48 bg-slate-200 dark:bg-neutral-800 relative overflow-hidden">
               <img src={img5} alt="Power Supply & UPS" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
               <div className="absolute bottom-4 left-6 w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all">
                 <i className="fa-solid fa-plug-circle-bolt"></i>
               </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-neutral-200 mb-4">Power Supply & UPS</h3>
              <p className="text-slate-600 dark:text-neutral-400 mb-8 flex-grow leading-relaxed">
                High-efficiency magnetic solutions optimized for Uninterruptible Power Supplies (UPS), inverters, and advanced industrial power conversion systems.
              </p>
              <HashLink smooth to="/contact#contact-form" className="text-emerald-500 font-semibold flex items-center gap-2 hover:gap-4 transition-all mt-auto">
                Discuss with us <i className="fa-solid fa-arrow-right"></i>
              </HashLink>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Solution;
