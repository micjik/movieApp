import React, { useState, useRef, useeffect, useEffect } from 'react'
import './Login.css'
import logonicon from "../../assets/logo.svg";

const Login = () => {
 const [email setEmail] =  useState("");
 const [password setPassword] = useState("");
 const [error setError] = useState("");

 const emailRef = useRef();
 const errRef = useRef();

 useEffect(()=> {
  emailRef.current.focus();
 },[])

 useEffect(()=> {
    setError("")
 }, [email, password])

 
  return (
    <div className='form-container'>
      <div className='logo'>
      <img src={logonicon} alt="logo.svg"/>
      </div>
      
      <div className="form">
        <div className="form-details">
        <h2>Login</h2>
        
        <input type="text"
         placeholder='Email address' 
         value={email}
         onChange={(e)=> setEmail(e.target.value)} /><br/>
        
        <input 
        type="password"
         placeholder='Password'
         value={password}
         onChange={(e)=> setPassword(e.target.value)}/><br/>
        <button>Login to your account</button>
        <div className='sign-up'>
        <p>Don't have an account? <span>Sign Up</span></p>
        </div>

        </div>
     </div>
    </div>
  )
}

export default Login
