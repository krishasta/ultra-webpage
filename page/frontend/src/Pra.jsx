import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


export default function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="p-10 space-y-10">
      <h1 className="text-3xl font-bold">Scroll down 👇</h1>

      <div data-aos="fade-up" className="bg-blue-500 p-10 rounded-2xl text-white">
        I fade up when scrolled into view
      </div>

      <div data-aos="zoom-in" className="bg-green-500 p-10 rounded-2xl text-white">
        I zoom in when scrolled into view
      </div>
      
<div className="animate-fade-in-fast">Fast fade pop</div>
<div className="animate-slide-in-delayed">Slide delayed</div>
<div className="animate-fadeIn">Fade in upwards</div>
<div className="animate-fadeSlideInLeft">Sidebar</div>
<div className="animate-fadeSlideInTop">Dropdown</div>


    </div>



  );
}
