import React, {useEffect, useState} from 'react';
import api from '../../api/api';
import styles from './Customers.module.css';

export default function Customers(){
  const [customers, setCustomers] = useState([]);
  useEffect(() => {
    api.get('/customers').then(r => setCustomers(r.data)).catch(e => console.error(e));
  }, []);
  return (
    <div>
      <h1 className={styles.header}>👨‍💼Customers</h1>
      <table className={styles.table}>
        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
        {customers.map(c => (
          <tr key={c.Customer_id}>
            <td>{c.Customer_id}</td>
            <td>{c.Full_Name}</td>
            <td>{c.Email}</td>
            <td>{c.Role}</td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  );
}
