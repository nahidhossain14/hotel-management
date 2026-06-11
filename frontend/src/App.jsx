import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './pages/Dashboard/Dashboard';
import Customers from './pages/Customers/Customers';
import Rooms from './pages/Rooms/Rooms';
import Booking from './pages/Booking/Booking';
import Staying from './pages/Staying/Staying';
//import styles from './App.module.css'; // optional

export default function App(){
  return (
    <div style={{display: 'flex', minHeight: '100vh'}}>
      <Sidebar />
      <div style={{flex:1, padding: '20px'}}>
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/customers" element={<Customers/>} />
          <Route path="/rooms" element={<Rooms/>} />
          <Route path="/booking" element={<Booking/>} />
          <Route path="/staying" element={<Staying/>} />
        </Routes>
      </div>
    </div>
  );
}
