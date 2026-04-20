import { fetchCsvData } from '../utils/csvLoader';
import Loading from '../Loading';
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect, useState } from 'react';

const AboutUs = () => {
  const [items, setItems] = useState([]);
  const [sections, setSections] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAboutData = async () => {
      try {
        const data = await fetchCsvData("AboutUs.csv");
        
        // Parse WhatWeDo items
        const whatWeDoList = data
          .filter(row => row.Section === "WhatWeDo")
          .map(row => ({ 
            title: row.Value, 
            desc: row.Value2, 
            img: row.Image 
          }));
        setItems(whatWeDoList);

        // Parse sections
        const aboutSections = {};
        data.filter(row => row.Section === "TextSection").forEach(row => {
          aboutSections[row.Key] = {
            title: row.Value,
            desc: row.Value2,
            img: row.Image
          };
        });
        setSections(aboutSections);
        setLoading(false);
      } catch (error) {
        console.error("Error loading about data:", error);
        setLoading(false);
      }
    };
    loadAboutData();
    AOS.init({ duration: 1000, once: true });
  }, []);

  const cx = 300;
  const cy = 300;
  const r = 220;
  if (loading) return <Loading />;

  return (
    <div className='relative min-h-screen pt-24 pb-16 overflow-hidden transition-colors duration-300'>
      <div className="pt-6 mb-12">
        <h1 className='page-heading'>About Ultra</h1>
      </div>
      <div className="w-full px-6 md:px-20  space-y-24">
        {/* what we do */}
        <div className="flex justify-center items-center w-full">
          {/* Desktop: Semi-circle */}
          <div className="hidden md:flex justify-center w-full">
            <svg width="600" height="350" data-aos="fade-in" className="overflow-visible">
              {/* Main arc */}
              <path
                d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
                stroke="currentColor"
                className="text-slate-300 dark:text-neutral-700 transition-colors"
                strokeWidth="2"
                fill="transparent"
              />

              {items.map((item, i) => {
                const angle = Math.PI - (i * (Math.PI / (items.length - 1)));
                const x = cx + r * Math.cos(angle);
                const y = cy - r * Math.sin(angle);

                return (
                  <g key={i}>
                    {/* Circle */}
                    <circle cx={x} cy={y} r="35" fill="currentColor" className="text-white dark:text-neutral-900 stroke-amber-500 transition-colors" strokeWidth="3" />
                    <image href={item.img} x={x - 20} y={y - 20} width="40" height="40" />

                    {/* Text above */}
                    <foreignObject x={x - 75} y={y - 58} width="160" height="80">
                      <div className="text-center text-sm">
                        <h3 className="font-semibold text-slate-800 dark:text-neutral-200">{item.title}</h3>
                        <p className="text-slate-500 dark:text-neutral-500">{item.desc}</p>
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile: Vertical timeline */}
          <div className="flex flex-col items-center gap-8 md:hidden mt-6 ">
            {items.map((item, i) => (
              <div key={i} className="flex flex-col items-center relative">
                {/* Circle with icon */}
                <div className="w-16 h-16 rounded-full border-4 border-amber-500 flex items-center justify-center bg-white dark:bg-neutral-900 transition-colors">
                  <img src={item.img} alt="" className="w-8 h-8" />
                </div>

                {/* Connector line */}
                {i !== items.length - 1 && (
                  <div className="w-1 h-12 bg-slate-300 dark:bg-neutral-700 transition-colors"></div>
                )}

                {/* Text */}
                <div className="mt-2 text-center px-4">
                  <h3 className="font-semibold text-slate-800 dark:text-neutral-200">{item.title}</h3>
                  <p className="text-slate-500 dark:text-neutral-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Our Mission */}
        {sections.Mission && (
          <section className="flex flex-col-reverse justify-center md:flex-row items-center gap-10 lg:gap-16 max-w-7xl mx-auto" data-aos="fade-in-fast" >
            {/* Left text */}
            <div className="md:w-1/2 space-y-4 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl transition-all duration-300">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600 text-center md:text-left">{sections.Mission.title}</h2>
              <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-center md:text-left">
                {sections.Mission.desc}
              </p>
            </div>
            <div className="md:w-1/2">
              <img
                src={sections.Mission.img}
                alt={sections.Mission.title}
                className="rounded-2xl shadow-xl w-full h-[250px] md:h-[350px] object-cover border border-slate-200 dark:border-neutral-800"
              />
            </div>
          </section>
        )}

        {/* Precision section */}
        {sections.Precision && (
          <section className="flex flex-col justify-center md:flex-row items-center gap-10 lg:gap-16 max-w-7xl mx-auto" data-aos="fade-in-fast"  >
            <div className="md:w-1/2">
              <img
                src={sections.Precision.img}
                alt={sections.Precision.title}
                className="rounded-2xl shadow-xl w-full h-[250px] md:h-[350px] object-cover border border-slate-200 dark:border-neutral-800"
              />
            </div>
            {/* Right text */}
            <div className="md:w-1/2 space-y-4 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl transition-all duration-300">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600 text-center md:text-left">{sections.Precision.title}</h2>
              <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-center md:text-left">
                {sections.Precision.desc}
              </p>
            </div>
          </section>
        )}

        {/* Our Passion section */}
        {sections.Passion && (
          <section className="flex flex-col-reverse justify-center md:flex-row items-center gap-10 lg:gap-16 max-w-7xl mx-auto" data-aos="fade-in-fast" >
            {/* Left text */}
            <div className="md:w-1/2 space-y-4 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl transition-all duration-300">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600 text-center md:text-left">{sections.Passion.title}</h2>
              <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-center md:text-left">
                {sections.Passion.desc}
              </p>
            </div>
            <div className="md:w-1/2">
              <img
                src={sections.Passion.img}
                alt={sections.Passion.title}
                className="rounded-2xl shadow-xl w-full h-[250px] md:h-[350px] object-cover border border-slate-200 dark:border-neutral-800"
              />
            </div>
          </section>
        )}

        {/* Commitment section */}
        {sections.Commitment && (
          <section className="flex flex-col justify-center md:flex-row items-center gap-10 lg:gap-16 max-w-7xl mx-auto" data-aos="fade-in-fast" >
            {/* Left Img */}
            <div className="md:w-1/2">
              <img
                src={sections.Commitment.img}
                alt={sections.Commitment.title}
                className="rounded-2xl shadow-xl w-full h-[250px] md:h-[350px] object-cover border border-slate-200 dark:border-neutral-800"
              />
            </div>
            <div className="md:w-1/2 space-y-4 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl transition-all duration-300">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600 text-center md:text-left">{sections.Commitment.title}</h2>
              <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-center md:text-left">
                {sections.Commitment.desc}
              </p>
            </div>
          </section>
        )}

        {/* Careers Section */}
        {sections.Careers && (
          <section className="flex flex-col-reverse justify-center md:flex-row items-center gap-10 lg:gap-16 max-w-7xl mx-auto" data-aos="fade-in-fast" >
            {/* Left text */}
            <div className="md:w-1/2 space-y-6 p-8 bg-white dark:bg-neutral-900/40 backdrop-blur-lg border border-slate-200 dark:border-neutral-700/50 rounded-2xl shadow-xl transition-all duration-300">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600 text-center md:text-left">{sections.Careers.title}</h2>
              <p className="text-slate-600 dark:text-neutral-400 leading-relaxed text-center md:text-left">
                {sections.Careers.desc}
              </p>
              <div className="flex justify-center md:justify-start">
                <a href="/contact" className="inline-block px-8 py-3 bg-amber-500 text-neutral-950 font-bold rounded-xl hover:bg-amber-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/20">
                  Join Our Team
                </a>
              </div>
            </div>
            <div className="md:w-1/2">
              <img
                src={sections.Careers.img}
                alt={sections.Careers.title}
                className="rounded-2xl shadow-xl w-full h-[250px] md:h-[350px] object-cover border border-slate-200 dark:border-neutral-800"
              />
            </div>
          </section>
        )}
      </div>

    </div>
  )
}

export default AboutUs;
