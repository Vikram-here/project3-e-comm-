import TextField from '@mui/material/TextField'
import React from 'react'
import './Login.css'

const Login = () => {
  return (
     <>
     <div className="login-info">
      <div className="log-form">

      
        <form>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label white">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    <div id="emailHelp" class="form-text white">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3 ">
    <label for="exampleInputPassword1" class="form-label white">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1"/>
  </div>
   
  <button type="submit" class="btn btn-primary white">Submit</button>
</form>
</div>
         
</div>
     </>
  )
}

export default Login
