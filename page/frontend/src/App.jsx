import { Outlet } from "react-router-dom"
import Footer from './components/Footer'
import Nav_bar from './components/nav_bar/Nav_bar'
import Home from "./components/Home"
import { useEffect } from "react"
import "@fortawesome/fontawesome-free/css/all.min.css";
import Loading from "./Loading"
import { useState } from "react"
import Pra from "./Pra"
const App = () => {
  const [loading, setLoading] = useState(true);
   useEffect(() => {
      setTimeout(() => setLoading(false), 2000); 
    }, []);
  return (
    <>
    {loading ? (<Loading/> ):
     (<div>
      <Nav_bar />
      <Outlet/>
      {/* <Home/> */}
      {/* <Pra/> */}
      <Footer/>
    </div>)}
    </>
    
  )
}

export default App
