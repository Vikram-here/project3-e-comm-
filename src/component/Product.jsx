import React, { useContext } from 'react'
import './product.css'
 

import { cartContext } from '../context/cartContext'


 
const Product = () => {
  const cart=useContext(cartContext);
 const {addToCart } =cart;
 
 
     const data=[ {img:"https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    < >
      <div className="prod-page">
        <div className="head">
         <h6>HOME <span><i class="fa-solid fa-angle-right"></i></span>ALL PRODUCTS</h6>
        </div>
        <div className="page-show">
          <div className="headline font ">
            <h1>All Products</h1>
            <p>This is your category description. It’s a great place to tell customers what this category is about, connect with your audience and draw attention to your products.</p>
          </div>
          <div className="prod row row-cols-lg-3 row-cols-md-2 row-cols-sm-1 mt-3 m-4 pb-3">
               
      {data.map(item=>(
      
       
      <div class="card-r " style={{width: "26rem",height:"28rem" ,padding:"1rem"}}>
  <img src={item.img}  style={{width: "25rem",height:"24rem", }} class="card-img-top "  />
  <div class="card-body ">
    <div className="head-cart">
       <h6>{item.desc}</h6>
       <div className="cart-icon">
          <button className='cart-r' onClick={()=>addToCart(item)}><i class="fa-solid fa-cart-shopping " style={{color:'black'}}>  </i></button> 
       </div>
       
    </div>
    
        <p>$ {item.price}</p> 
  </div>
</div>
        
 
      ))} 
       
          </div>
        </div>
      </div>

    </ >
  )
}

 
 

export default Product
