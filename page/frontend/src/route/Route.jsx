import { createBrowserRouter } from "react-router";
import App from "../App";
import Product from "../components/Product";
import ContactUs from "../components/ContactUs";
import AboutUs from "../components/AboutUs";
import Home from "../components/Home";
import Solution from "../components/Solution";
import Prooduct1 from "../components/products/Prooduct1";
const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: `/product`, element: <Product /> },
      { path: "/solution", element: <Solution /> },
      { path: "/contact", element: <ContactUs /> },
      { path: "/about", element: <AboutUs /> },
      { index: true, element: <Home /> },
      {path:"/pro/:id",element:<Prooduct1 />}
    ]
  }
])

export default Router