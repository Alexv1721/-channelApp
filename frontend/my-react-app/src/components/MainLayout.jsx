import React from 'react';
import Nav from './Nav';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div style={{display:'flex',width:'100%'}}>
      <Nav />
      <div style={{ padding: '20px' }}>
        <Outlet /> 
      </div>
    </div>
  );
};

export default MainLayout;
