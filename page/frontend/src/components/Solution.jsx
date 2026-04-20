import { fetchCsvData } from '../utils/csvLoader';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

const Solution = () => {
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSolutions = async () => {
      try {
        const data = await fetchCsvData("Solution.csv");
        setSolutions(data);
        setLoading(false);
      } catch (error) {
        console.error("Error loading solutions:", error);
        setLoading(false);
      }
    };
    loadSolutions();
  }, []);

  const getAccentColor = (id) => {
    const colors = {
      'custom-design': 'amber',
      'industrial-solutions': 'cyan',
      'medical-field': 'blue',
      'audio-field': 'purple',
      'power-supply': 'emerald'
    };
    return colors[id] || 'amber';
  };

  if (loading) return null; // Or a loading spinner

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
          {solutions.map((item) => {
            const accent = getAccentColor(item.id);
            const colorClasses = {
              amber: 'bg-amber-500 shadow-amber-500/10 text-amber-500',
              cyan: 'bg-cyan-500 shadow-cyan-500/10 text-cyan-500',
              blue: 'bg-blue-500 shadow-blue-500/10 text-blue-500',
              purple: 'bg-purple-500 shadow-purple-500/10 text-purple-500',
              emerald: 'bg-emerald-500 shadow-emerald-500/10 text-emerald-500'
            };

            return (
              <div 
                key={item.id} 
                className={`flex flex-col bg-white/70 dark:bg-neutral-900/50 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-${accent}-500/10 transition-all duration-300 group scroll-mt-32 overflow-hidden ${item.id === 'power-supply' ? 'md:col-span-2 lg:col-span-1' : ''}`} 
                id={item.id}
              >
                <div className="w-full h-48 bg-slate-200 dark:bg-neutral-800 relative overflow-hidden">
                   <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                   <div className={`absolute bottom-4 left-6 w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all ${colorClasses[accent].split(' ')[0]}`}>
                     <i className={`fa-solid ${item.icon}`}></i>
                   </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-neutral-200 mb-4">{item.title}</h3>
                  <p className="text-slate-600 dark:text-neutral-400 mb-8 flex-grow leading-relaxed">
                    {item.desc}
                  </p>
                  <HashLink smooth to={item.link} className={`${colorClasses[accent].split(' ')[2]} font-semibold flex items-center gap-2 hover:gap-4 transition-all mt-auto`}>
                    Discuss with us <i className="fa-solid fa-arrow-right"></i>
                  </HashLink>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Solution;
