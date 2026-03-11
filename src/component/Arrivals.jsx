import React, { useContext } from 'react'
import "tailwindcss";
import './Arrival.css'
import './navbar.css'
import { cartContext } from '../context/cartContext'


 
const Arrivals = () => {
  const cart=useContext(cartContext);
 const {addToCart,cartItem} =cart;
 
 
     const data=[{img:"https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:101,
     },  {img:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=705&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:102,
     },
      {img:"https://images.unsplash.com/photo-1611312449297-a69dc9c3987b?q=80&w=698&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:103,
       },  {img:"https://images.unsplash.com/photo-1601136610007-1ecf5706c908?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:104,
     },
   
   
   {img:"https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:105,
     },  {img:"https://images.unsplash.com/photo-1602573991155-21f0143bb45c?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:106,
     },
      {img:"https://images.unsplash.com/photo-1713881917939-b558c8f50ccd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:107,
       },  {img:"https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=780&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:108,
     },
    {img:"https://images.unsplash.com/photo-1753192108753-81be0db2f7fe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        desc:"outfit",
        price:200,
        id:109,
     }];

   
  return (
    <  >
    <div className="main">

    {/* <div className="scr">
            <div className="left-icon">
         <i class="fa-solid fa-chevron-left"></i>
            </div>
         </div> */}
      <div className="arrival">
         
         
      {data.map(item=>(
      
      <div className="product-page length">
      <div class="card-r" style={{width: "22rem",height:"22rem"}}>
  <img src={item.img}  style={{width: "22rem",height:"22rem", }} class="card-img-top "  />
  <div class="card-body">
    <div className="head-cart">
       <h6>{item.desc}</h6>
       <div className="cart-icon">
          <button className='cart-r' onClick={()=>addToCart(item)}><i class="fa-solid fa-cart-shopping " style={{color:'black'}}>  </i></button> 
       </div>
       
    </div>
    
        <p>$ {item.price}</p> 
  </div>
</div>
        
</div>
      ))} 

      
      </div>
      {/* <div className="scr">
            <div className="right-icon">
        <i class="fa-solid fa-chevron-right"></i>
            </div>
         </div> */}
      </div>
      
    </ >
  )
}

export default Arrivals


//  <div className="product-page length">
      //   <div className="image img-len">
      //       <img className='img-len' src={item.img}  ></img>
      //   </div>
      //   <div className="desc font">
      //    <div className="head-cart">
      //     <h3>{item.desc}</h3>
      //     <div className="but-blk">
      //       <button className='cart-r font'  onClick={()=>addToCart(item)} >Add <i class="fa-solid fa-cart-shopping"></i></button>
          
      //     </div>
          
      //    </div>
  
      //        <p>$ {item.price}</p>
 
      //   </div>
      //  </div>
      //   const cart=useContext(cartContext);
   //   const {addToCart}=cart;