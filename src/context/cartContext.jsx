import { createContext, useState } from "react";

 export const cartContext=createContext(null);
 export const CartProvider=({children})=>{
    const[cartItem,setCartItem]=useState([]);
    const addToCart=(item,event)=>{
         
        setCartItem([...cartItem,item])
        console.log(cartItem);
        
    }
    let del=(id)=>{
             setCartItem(cartItem.filter((item)=>item.id!=id))
        }
    return <cartContext.Provider value={{addToCart:addToCart,cartItem:cartItem,del:del}} >
             {children}
    </cartContext.Provider>

}


 