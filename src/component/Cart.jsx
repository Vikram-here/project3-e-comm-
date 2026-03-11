 import React, { useContext } from 'react'
import { cartContext } from '../context/cartContext'
import './cart.css'


const Cart = () => {
   const cart=useContext(cartContext);
    const {cartItem,del} =cart;
    console.log(cartItem);
  return (
     <>
     <div className="dash-cart">
      <div className="content">

      
         <div className="head-part">
         <h6>HOME <span><i class="fa-solid fa-angle-right"></i></span>My Cart ({cartItem.length})</h6>
         </div>
         {
            cartItem.length > 0 ? <div className=""> 
            <div className="">
               {/* <h2>Cart({cartItem.length})</h2> */}
               <div  >
                {cartItem.map(prod=>(

                  <div className='prod-cart-item' >
                     <div className='prod-area-cart' > 
                        <div className="">
                          <img src={prod.img}  style={{width: "6rem",height:"7rem", }}    />
                        </div>
                        <div className="head-body">
                           <h4>{prod.desc}</h4>
                           <p>${prod.price}</p>
                        </div>
                         

                     </div>
                     <div className="quant-cart">
                        <button>-</button>
                        <span>{1}</span>
                        <button>+</button>

                     </div>
                     <div className="del-cart">
                        <button onClick={()=>del(prod.id)}><i class="fa-solid fa-trash-can"></i></button>
                     </div>

                  </div>
                ))}

               </div>

            </div>
            
            </div>: <div className="empty-cart"> <h1>Empty Cart <i class="fa-solid fa-face-frown"></i></h1></div>

         }
         </div>
     </div>
     
     </>
  )
}

export default Cart
