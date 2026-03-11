import React from 'react'
import './Footer.css'
const Footer = () => {
  return (
    <>
    <div className='footer' >
       <div className="social font space">
          <h2>Prime Fit</h2>

       </div>
       <div className="contact font space">
          <p>8288899435</p>
          <p>vraj48217@gmail.com</p>
          <p> 300 Maloya chandigarh,<br></br>Pin code 160025</p>

       </div>
       <div className="policy font space">
          <p>Privacy policy</p>
          <p>Accessibility statement</p>
          <p>Shipping policy</p>
          <p>Terms & Conditions</p>
          <p>Refund policy</p>


       </div>
       <div className="subscribe font space">
          <p>stay connected</p>
          <div className="icon">
            <i class="fa-brands fa-facebook-f"></i>
          <i class="fa-brands fa-instagram"></i>
          <i class="fa-brands fa-twitter"></i>
          </div>
         
       </div>
      

    </div>
     <div className="copyright-r font">
        <p><i class="fa-regular fa-copyright"></i>2035 by Prime fit</p>
       </div>
    </>
  )
}

export default Footer
