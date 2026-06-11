import React, { useEffect, useState } from "react";
import api from "../../api/api";
import styles from "./dashboard.module.css";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api
      .get("/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!data) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>📊Dashboard</h1>

      {/* Cards Section */}
      <div className={styles.cards}>
        <div className={`${styles.card} ${styles.rooms}`}>
          <h3>Total Rooms</h3>
          <p>{data.total_rooms}</p>
        </div>
        <div className={`${styles.card} ${styles.available}`}>
          <h3>Available Rooms</h3>
          <p>{data.available_rooms}</p>
        </div>
        <div className={`${styles.card} ${styles.customers}`}>
          <h3>Total Customers</h3>
          <p>{data.total_customers}</p>
        </div>
        <div className={`${styles.card} ${styles.stayings}`}>
          <h3>Current Stayings</h3>
          <p>2</p>
        </div>
      </div>

      {/* About Section */}
      <section className={styles.about}>
        <h2>🏨 About Hotel</h2>
        <p>
          Welcome to our LuxNest. Here you can manage rooms,
          bookings, customers and track current stayings. Our hotel provides
          comfortable rooms, quick service, and 24/7 customer support.
        </p>
      </section>
    </div>
  );
}
