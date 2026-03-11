import React from 'react'
import './hero.css'
import './navbar.css'
 
 
 
const hero = () => {
  return (
    <>
    
    <div className='hero'>
        <div className="desc">
            <div className="desc-main">
              <h1><span  className='h-head' >Designed <br></br>To Move</span></h1>
              <p><span className='font para'>Step into a world where every shoe is a masterpiece -<br></br>crafted from the finest materials for elegance, comfort,and style</span></p>
              <div className="  font">
                <p className='shoping'>Shop Now</p>
                </div> 
            </div>
        
        </div>
           <div >
             <div className="photo">
                     
          </div>    
          
        </div>  
       
        
    </div>
      <div className="product">
        <div className="edition">
           <div className="para1"> 
             <h1><span className='product-head '>New Arrivals</span></h1>
             <p className='font'>Limited edition</p>
            </div>
            <div className="para2">
              <p className='font'>Discover the latest trends in fashion clothes. Elevate your look with our <br></br>exclusive collection that blends style with comfort.</p>
            </div>
            
        </div>
            
     
        
    </div>
    
    
    
    </>
  )
}

export default hero
