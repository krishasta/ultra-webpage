import img from '../public/images/step up transformer.gif'
import img1 from '../public/images/Logo-removebg-preview[1].png'

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center 
                    animate-pulse 
                    bg-[linear-gradient(210deg,#000000,#00c6ff)] 
                    bg-[length:200%_200%] 
                    w-screen h-screen 
                    overflow-hidden">
      
      <img src={img1} alt="Logo" className="w-32 h-20 bg-white object-contain" />
      <img src={img} alt="Loading..." className="w-60 max-w-full p-2 object-contain" />
      <h1 className="p-2 text-2xl text-white">Loading....</h1>
    </div>
  )
}
