import axios from 'axios';
import React, { ReactNode, useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
const nav=useNavigate()
  useEffect(() => {
    async function checkUser() {

      try {
        const response = await axios.get('http://localhost:5000/user/user', {
          headers: { Authorization: localStorage.getItem('ctoken') },
        });
        if (response.data.data) {
          setIsAuthenticated(true);

        } else {
          setIsAuthenticated(false);
          nav('/login')
        }
      } catch (error) {
        console.error('Error during authentication check:', error);
        setIsAuthenticated(false);
        nav('/login')

      }
    }


    checkUser();
  }, []);  
  if (!localStorage.getItem('ctoken')) {
    return <Navigate to='/login'/>
   } 
   if(!setIsAuthenticated){
    return <Navigate to='/login'/>
   }

  return <>{children}</>;
};

export default PrivateRoute;
