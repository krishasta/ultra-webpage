import img1 from '../public/images/Logo-removebg-preview[1].png'

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center 
                    bg-slate-50 dark:bg-neutral-950
                    w-screen h-screen 
                    overflow-hidden gap-8 transition-colors duration-300">
      
      <img src={img1} alt="Logo" className="w-40 md:w-48 h-auto object-contain drop-shadow-sm rounded-xl bg-white/80 dark:bg-white p-4" />
      
      {/* CSS Circle Loading Spinner */}
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-slate-300 dark:border-neutral-700 border-t-amber-500 dark:border-t-amber-500 rounded-full animate-spin"></div>
        <h1 className="text-lg md:text-xl font-medium text-slate-600 dark:text-neutral-400 tracking-wider">
          Loading...
        </h1>
      </div>
    </div>
  )
}
