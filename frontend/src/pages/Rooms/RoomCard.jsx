import React from 'react';
import styles from './RoomCard.module.css';

export default function RoomCard({room, onChangeStatus}){
  return (
    <div className={styles.card}>
      <h3>Room {room.Number} — {room.Type}</h3>
      <p>Price: ${room.Price}</p>
      <p>Status: <strong>{room.Status}</strong></p>
      <div style={{marginTop:8}} className={styles.buttons}>
        <button onClick={() => onChangeStatus(room.Room_id, 'Available')}>Set Available</button>
        <button onClick={() => onChangeStatus(room.Room_id, 'Booked')}>Set Booked</button>
        <button onClick={() => onChangeStatus(room.Room_id, 'Maintenance')}>Maintenance</button>
      </div>
    </div>
  );
}
