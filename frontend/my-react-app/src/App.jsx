import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SignUpPage from '../src/components/SignUpPage';
import Channels from './components/Channels';
import Chat from './components/Chat';
import Search from './components/Search';
import LoginPage from './components/LoginPage';
import Nav from './components/Nav';
import ChannelInfo from './components/ChannelInfo';
import PrivateRoute from './components/PrivateRoute';
import MainLayout from './components/MainLayout';
import UserProfile from './components/UserProfile';
import CreateChannel from './components/CreateChannel';

const App = () => {
  return (
    <div style={{ display: 'flex' }}>
      <BrowserRouter>
        <Routes>
        
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignUpPage />} />

          <Route
            path="/"
            element={
              <PrivateRoute>
                <MainLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<Channels />} /> 
            <Route path="create" element={<CreateChannel />} />
            <Route path="chat/:cid" element={<Chat />} />
            <Route path="search" element={<Search />} />
            <Route path="info/:cid" element={<ChannelInfo />} />
            <Route path="profile" element={<UserProfile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
