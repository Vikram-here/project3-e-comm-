 import React, { useContext } from 'react'
import { cartContext } from '../context/cartContext'
 import {NavLink} from 'react-router-dom'

import './navbar.css'
const navbar = () => {
  const cart=useContext(cartContext);
      const {cartItem} =cart;
  return (
     <>
     <div className="nav-r">
        <div className="logo">
         <h3><span className='prime-r'><NavLink to="/" className='no-underline' >PRime fit </NavLink> </span></h3> 
        </div>
        <div className="list-r">
          <ul className="item-r font">
           <li>  <NavLink to="/product" className={(el)=>{return el.isActive?"navigation":" "}}>All products </NavLink>  </li>
            <li><NavLink to="/about" className={(el)=>{return el.isActive?"navigation":" "}} >About</NavLink></li>
            <li><NavLink to="/contact" className={(el)=>{return el.isActive?"navigation":" "}} >Contact</NavLink> </li>
          </ul>
        </div>
        <div className="auth-r font">
          <div className="log ">
          <li> <NavLink to="/login" className={(el)=>{return el.isActive?"navigation":" "}} >Log In </NavLink>      </li>    </div>
          <div className="cart">
            <NavLink to="/cart" className={(el)=>{return el.isActive?"navigation":" "}} ><i class="fa-solid fa-cart-shopping " style={{color:'black'}}><sup>{cartItem.length}</sup></i></NavLink>
          </div>
        </div>
     </div>
     </>
  )
}
export default navbar;
 
