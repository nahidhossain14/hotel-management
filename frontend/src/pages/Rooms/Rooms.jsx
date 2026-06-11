import React, {useEffect, useState} from 'react';
import api from '../../api/api';
import RoomCard from './RoomCard';
import styles from "./Rooms.module.css";

export default function Rooms(){
  const [rooms, setRooms] = useState([]);
  useEffect(() => {
    fetchRooms();
  }, []);
  const fetchRooms = () => api.get('/rooms').then(r => setRooms(r.data)).catch(e => console.error(e));
  const onChangeStatus = (id, status) => {
    api.patch(`/rooms/${id}/status`, { Status: status }).then(() => fetchRooms());
  };
  return (
    <div>
      <h1 className={styles.header}>🏠Rooms</h1>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))', gap:12}}>
        {rooms.map(r => <RoomCard key={r.Room_id} room={r} onChangeStatus={onChangeStatus} />)}
      </div>
    </div>
  );
}
