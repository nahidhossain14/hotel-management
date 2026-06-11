// Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

export default function Sidebar(){
  return (
    <div className={styles.sidebar}>
      <h2>LuxNest</h2>
      <nav>
        <NavLink to="/" className={({isActive}) => isActive ? styles.active : ''}>Dashboard</NavLink>
        <NavLink to="/customers" className={({isActive}) => isActive ? styles.active : ''}>Customers</NavLink>
        <NavLink to="/rooms" className={({isActive}) => isActive ? styles.active : ''}>Rooms</NavLink>
        <NavLink to="/booking" className={({isActive}) => isActive ? styles.active : ''}>Booking</NavLink>
        <NavLink to="/staying" className={({isActive}) => isActive ? styles.active : ''}>Staying</NavLink>
      </nav>
    </div>
  );
}
