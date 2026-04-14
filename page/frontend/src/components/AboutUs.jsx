import React from 'react'
import img from "../../public/images/img.jpg"
import des from '../../public/images/discover.png'
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from 'react';
import b_1 from "../../public/images/IMG_9926.JPG"
import b_2 from "../../public/images/IMG_9892.JPG"
import b_3 from "../../public/images/IMG_9932.JPG"
const AboutUs = () => {
   const items = [
    { img: "../../public/images/", title: "Text Here", desc: "" },
    { img: "../../public/images/", title: "Text Here", desc: "" },
    { img: "../../public/images/", title: "Text Here", desc: "" },
    { img: "../../public/images/", title: "Text Here", desc: "" },
    { img: "../../public/images/", title: "Text Here", desc: "" },
    { img: "../../public/images/", title: "Text Here", desc: "" },
  ];
    useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);
   const cx = 300; 
  const cy = 300; 
  const r = 220;  
  return (
    <div className='bg-[linear-gradient(210deg,#000000,#00c6ff)] bg-[length:200%_200%] pt-20'>
      {/* <div className=" pt-20">
        <h1 className='text-5xl p-10 '>About ULTRA</h1>
      </div> */}
      <div className="w-full px-6 md:px-20  space-y-24">
        {/* what we do */}
   <div className="flex justify-center items-center w-full">
      {/* Desktop: Semi-circle */}
      <div className="hidden md:flex">
        <svg width="600" height="350" data-aos="fade-in">
          {/* Main arc */}
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
            stroke="#ccc"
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
                <circle cx={x} cy={y} r="35" fill="white" stroke="#0ea5e9" strokeWidth="3" />
                <image href={item.img} x={x - 20} y={y - 20} width="40" height="40" />

                {/* Text above */}
                <foreignObject x={x - 75} y={y - 58} width="160" height="80">
                  <div className="text-center text-sm">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-gray-500">{item.desc}</p>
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
            <div className="w-16 h-16 rounded-full border-4 border-sky-500 flex items-center justify-center bg-white">
              <img src={item.img} alt="" className="w-8 h-8" />
            </div>

            {/* Connector line */}
            {i !== items.length - 1 && (
              <div className="w-1 h-12 bg-gray-300"></div>
            )}

            {/* Text */}
            <div className="mt-2 text-center px-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
        {/* Our Mission */}
        <section className="flex flex-col justify-center md:flex-row  items-center md:items-start gap-10  " data-aos="fade-in-fast" >
          {/* Left text */}
          <div className="md:w-1/3 space-y-4 shadow-xl ">
            <h2 className="text-2xl md:text-3xl font-bold text-black text-center">Our Mission</h2>
          <p className="text-white leading-relaxed">
      To engineer high-performance toroidal transformers and magnetic components that deliver unmatched efficiency, reliability, and innovation to global technology partners.
            </p>
          </div>
          <div className="md:w-1/3">
            <img
              src={b_1}
              alt="Our Mission"
              className="rounded-2xl shadow-lg md:h-[350px] md:w-[400px] sm:h[200px]"
            />
          </div>
        </section>
        <section className="flex flex-col justify-center md:flex-row items-center md:items-start gap-10  "  data-aos="fade-in-fast"  >
           <div className="md:w-1/3">
            <img
              src={b_2}
              alt="Our Story"
              className="rounded-2xl shadow-lg"
            />
          </div>
          {/* Right text */}
          <div className="md:w-1/3 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center ">Percision</h2>
            <p className="text-white leading-relaxed">
We believe in engineering accuracy at every stage—from winding a toroidal core to final testing. Every transformer and magnetic component we produce is built with uncompromising attention to detail. Precision is not just a goal, it is the foundation of the trust our customers place in us.
            </p>
          </div>
        </section>
           <section className="flex flex-col justify-center md:flex-row items-center md:items-start gap-10  " data-aos="fade-in-fast" >
          {/* Left text */}
          <div className="md:w-1/3 space-y-4 shadow-xl ">
            <h2 className="text-2xl md:text-3xl font-bold text-black text-center ">Our Passion</h2>
          <p className="text-white leading-relaxed">
We're driven by the art and science of magnetics—every design, every material choice, every test is fueled by relentless curiosity and dedication to pushing the boundaries of what’s possible.
            </p>
          </div>
          <div className="md:w-1/3">
            <img
              src={b_3}
              alt="Our Mission"
              className="rounded-2xl shadow-lg md:h-[350px] md:w-[400px] sm:h[200px"
            />
          </div>
        </section>
         <section className="flex flex-col justify-center md:flex-row items-center md:items-start gap-10  " data-aos="fade-in-fast" >
          {/* Left text */}
          <div className="md:w-1/3">
            <img
              src={img}
              alt="Our Mission"
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div className="md:w-1/3 space-y-4 shadow-xl  ">
            <h2 className="text-2xl md:text-3xl font-bold text-black text-center ">Our Mission</h2>
          <p className="text-white leading-relaxed p-4">
      To engineer high-performance toroidal transformers and magnetic components that deliver unmatched efficiency, reliability, and innovation to global technology partners.
            </p>
          </div>
        </section>
      </div>

    </div>
  )
}

export default AboutUs
