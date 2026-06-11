import React, { useEffect, useState } from "react";
import api from "../../api/api";
import styles from "./staying.module.css";

export default function Staying() {
  const [stayings, setStayings] = useState([]);

  useEffect(() => {
    api
      .get("/stayings/current")
      .then((r) => setStayings(r.data))
      .catch((e) => console.error(e));
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🏨 Current Stayings</h1>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
          <tr>
            <th>ID</th>
            <th>Room</th>
            <th>Customer</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Status</th>
          </tr>
          </thead>
          <tbody>
          {stayings.map((s) => (
            <tr key={s.Staying_Room_id}>
              <td>{s.Staying_Room_id}</td>
              <td>
                <span className={styles.roomNumber}>{s.Room_Number}</span>{" "}
                <span className={styles.roomType}>({s.Room_Type})</span>
              </td>
              <td className={styles.customer}>{s.Customer_Name}</td>
              <td>{new Date(s.Check_in).toLocaleString()}</td>
              <td>{new Date(s.Check_out).toLocaleString()}</td>
              <td>
                  <span
                    className={`${styles.status} ${
                      s.Status === "Staying"
                        ? styles.staying
                        : s.Status === "Checked-out"
                          ? styles.checkedOut
                          : styles.other
                    }`}
                  >
                    {s.Status}
                  </span>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
