import React, { useEffect, useState } from 'react';
import '../styles/LoginPage.css';
// import PopupMessage from './opupMessage'
// import { ToastContainer } from 'react-toastify';

import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
const nav=useNavigate('')
  useEffect(()=>{
if(localStorage.getItem('ntoken')){
nav('/')
}
  },[])

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateForm = () => {
    let isValid = true;
    const newErrors = { email: '', password: '' };
    if (!email) {
      newErrors.email = 'Email is required.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Invalid email format.';
      isValid = false;
    }
    if (!password) {
      newErrors.password = 'Password is required.';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    if (validateForm()) {
      setEmail('');
      setPassword('');
      setErrors({ email: '', password: '' });}
    try{
      const res=await axios.post('http://localhost:5000/user/login',{email:email,password:password})
      
      
      localStorage.setItem('ctoken',res.data.token)
      // PopupMessage({ message: 'Login SucessFully', type: 'suc' });
      setTimeout(() => {
        nav('/')
      }, 2000);
    }
    catch(err){
      console.log(err);
      // PopupMessage({ message: 'Something went wrong! Try again later', type: 'danger' });
setTimeout(() => {
  nav('/')
}, 2000);
      
    }
    }
    return (
      <div className="login-container"   style={{backgroundColor:'',width:'100%'}}>
        <div className="login-box">
          <h2 className="login-title">Login</h2>
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label style={{color:"rgb(24, 200, 220)"}} htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
               
                className={`form-input ${errors.email ? 'error-border' : ''}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="password" 
               style={{color:"rgb(24, 200, 220)"}}
              className="form-label">Password</label>
              <input
                type="password"
                id="password"
                className={`form-input ${errors.password ? 'error-border' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              {errors.password && <p className="error-text">{errors.password}</p>}
            </div>
            <button type="submit" className="login-button">Login</button>
          </form>
        </div>
        {/* <ToastContainer/> */}
      </div>
    );
  
  };

 

export default LoginPage;
