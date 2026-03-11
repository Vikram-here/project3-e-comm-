import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
 

import './contact.css'


const Contact = () => {
  return (
   <>
   <div className="contact-page">
    <div className="cont-photo">


    </div>
    <div className="cont-form cont-head">
      <div className="cont-head font">
     <h2>Get In Touch</h2>
     <br></br>
      <p>Have a question or need assistance? Feel free to reach out to us. Our team is here to help you find the ideal pair of shoes that suit your needs.</p>
     <br></br>
     <div className="frm">
 <form>
  <div class="mb-3">
    <div class="mb-3 ">
    <label for="exampleInputPassword1" class="form-label white">Name</label>
    <input type="text" class="form-control" id="exampleInputPassword1"/>
  </div>
    <label for="exampleInputEmail1" class="form-label white">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    <div id="emailHelp" class="form-text white">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3 ">
    <label for="exampleInputPassword1" class="form-label white">mobile no</label>
    <input type="text" class="form-control" id="exampleInputPassword1"/>
  </div>
   
  <button type="submit" class="btn btn-primary white">Submit</button>
</form>
     </div>
     
      </div>
       
      
    </div>
   </div>

   
   </>
  )
}

export default Contact
