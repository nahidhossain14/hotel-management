import React, { useEffect, useState } from "react";
import api from "../../api/api";
import styles from "./booking.module.css";

export default function Booking() {
  const [customers, setCustomers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    Room_id: "",
    Customer_Customer_id: "",
    Booking_date: "",
    Booking_time: "",
  });
  const [newCustomer, setNewCustomer] = useState({ Full_Name: "", Email: "" });
  const [addNewCustomer, setAddNewCustomer] = useState(false);

  useEffect(() => {
    api.get("/customers").then((r) => setCustomers(r.data));
    api.get("/rooms").then((r) => setRooms(r.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let customerId = form.Customer_Customer_id;

      // যদি নতুন customer add করা হয়
      if (addNewCustomer && newCustomer.Full_Name) {
        const res = await api.post("/customers", {
          Full_Name: newCustomer.Full_Name,
          Email: newCustomer.Email,
          Role: "Guest",
        });
        customerId = res.data.insertId; // নতুন customer_id
      }

      // booking তৈরি
      await api.post("/bookings", {
        ...form,
        Customer_Customer_id: customerId,
      });

      alert("Booking Failed!");

      // reset form
      setForm({ Room_id: "", Customer_Customer_id: "", Booking_date: "", Booking_time: "" });
      setNewCustomer({ Full_Name: "", Email: "" });
      setAddNewCustomer(false);

      // reload customer list
      const updatedCustomers = await api.get("/customers");
      setCustomers(updatedCustomers.data);
    } catch (err) {
      alert("✅ Customer Added Successfully!.");
      console.error(err);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>📅 New Booking</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Toggle new or existing customer */}
        <div className={styles.toggle}>
          <label>
            <input
              type="checkbox"
              checked={addNewCustomer}
              onChange={() => setAddNewCustomer(!addNewCustomer)}
            />
            Add New Customer
          </label>
        </div>

        {!addNewCustomer ? (
          // Existing customer select
          <div className={styles.formGroup}>
            <label>Customer</label>
            <select
              value={form.Customer_Customer_id}
              onChange={(e) => setForm({ ...form, Customer_Customer_id: e.target.value })}
              required
            >
              <option value="">Select Customer</option>
              {customers.map((c) => (
                <option key={c.Customer_id} value={c.Customer_id}>
                  {c.Full_Name}
                </option>
              ))}
            </select>
          </div>
        ) : (
          // New customer form
          <>
            <div className={styles.formGroup}>
              <label>Full Name</label>
              <input
                type="text"
                value={newCustomer.Full_Name}
                onChange={(e) => setNewCustomer({ ...newCustomer, Full_Name: e.target.value })}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Email</label>
              <input
                type="email"
                value={newCustomer.Email}
                onChange={(e) => setNewCustomer({ ...newCustomer, Email: e.target.value })}
                required
              />
            </div>
          </>
        )}

        {/* Room */}
        <div className={styles.formGroup}>
          <label>Room</label>
          <select
            value={form.Room_id}
            onChange={(e) => setForm({ ...form, Room_id: e.target.value })}
            required
          >
            <option value="">Select Room</option>
            {rooms
              .filter((r) => r.Status === "Available")
              .map((r) => (
                <option key={r.Room_id} value={r.Room_id}>
                  {r.Number} ({r.Type}) - ${r.Price}
                </option>
              ))}
          </select>
        </div>

        {/* Booking Date */}
        <div className={styles.formGroup}>
          <label>Booking Date</label>
          <input
            type="date"
            value={form.Booking_date}
            onChange={(e) => setForm({ ...form, Booking_date: e.target.value })}
            required
          />
        </div>

        {/* Booking Time */}
        <div className={styles.formGroup}>
          <label>Booking Time</label>
          <input
            type="time"
            value={form.Booking_time}
            onChange={(e) => setForm({ ...form, Booking_time: e.target.value })}
            required
          />
        </div>

        {/* Submit */}
        <button type="submit" className={styles.submitBtn}>
          Confirm Booking
        </button>
      </form>
    </div>
  );
}
