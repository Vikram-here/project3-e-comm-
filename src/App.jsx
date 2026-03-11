import React from 'react';
 
import Navbar from './component/navbar';
import About  from './component/About';
import Product from './component/Product';
import Contact from './component/Contact';
 
import Home from './Home';

import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Footer from './component/Footer';
import Login from './component/Login';
import { CartProvider } from './context/cartContext';
import Cart from './component/Cart';

 

function App() {
  const router=createBrowserRouter([
    {
      path:"/",
      element:< >

       <CartProvider>
    <Navbar/>
     <Home></Home>
     <Contact></Contact>
     <Footer></Footer>
      </CartProvider>
      
    </>,
    },
    {
      path:"/about",
      element:<><CartProvider><Navbar/><About></About> <Footer></Footer></CartProvider></>
    },
     {
      path:"/contact",
      element:<><CartProvider><Navbar/><Contact></Contact> <Footer></Footer></CartProvider></>
    },
     {
      path:"/product",
      element:<><CartProvider>
      <Navbar/><Product></Product> <Footer></Footer></CartProvider></>
    },
    {
      path:"/login",
      element:<><CartProvider><Navbar/><Login></Login></CartProvider></>
    },
     {
      path:"/cart",
      element:<><CartProvider><Navbar/><Cart></Cart><Footer></Footer></CartProvider></>
    }

  ])
  
  return (
    
    <>
     
    
    <RouterProvider router={router}/>
     
     
    
    </>
    
  )
}

export default App
