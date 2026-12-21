
import React, { useState, useEffect } from "react";
import apiRequest from "../services/api";
import "./Transport.css";

function Transport() {
  const [form, setForm] = useState({
    pickupLocation: "",
    deliveryLocation: "",
    product: "",
    quantity: "",
    vehicleType: "Truck",
    transportDate: "",
  });


  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [transports, setTransports] = useState([]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const result = await apiRequest("/transport", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          quantity: Number(form.quantity),
        }),
      });

      setMessage("Transport request submitted successfully!");

      setForm({
        pickupLocation: "",
        deliveryLocation: "",
        product: "",
        quantity: "",
        vehicleType: "Truck",
        transportDate: "",
      });

      setTransports((old) => [result, ...old]);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const loadTransports = async () => {
    try {
      setLoading(true);
      setMessage("");

      const data = await apiRequest("/transport");
      setTransports(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadTransports();
  }, []);



  return (
    <div className="transport-page">
      <h2>Transport Services</h2>
      <p>Arrange delivery for your agricultural products.</p>

      <form className="transport-form" onSubmit={handleSubmit}>
        <label>Pickup Location</label>
        <input
          name="pickupLocation"
          value={form.pickupLocation}
          onChange={handleChange}
          placeholder="Enter pickup location"
          required
        />

        <label>Delivery Location</label>
        <input
          name="deliveryLocation"
          value={form.deliveryLocation}
          onChange={handleChange}
          placeholder="Enter delivery location"
          required
        />

        <label>Product Name</label>
        <input
          name="product"
          value={form.product}
          onChange={handleChange}
          placeholder="e.g. Wheat, Rice"
          required
        />

        <label>Quantity</label>
        <input
          type="number"
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Enter quantity"
          min="1"
          required
        />

        <label>Vehicle Type</label>
        <select
          name="vehicleType"
          value={form.vehicleType}
          onChange={handleChange}
        >
          <option value="Truck">Truck</option>
          <option value="Mini Truck">Mini Truck</option>
          <option value="Tractor">Tractor</option>
          <option value="Other">Other</option>
        </select>

        <label>Transport Date</label>
        <input
          type="date"
          name="transportDate"
          value={form.transportDate}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Book Transport"}
        </button>
      </form>

      {message && <p className="transport-message">{message}</p>}

      <button
        type="button"
        className="load-transport-btn"
        onClick={loadTransports}
        disabled={loading}
      >
        View My Transport Requests
      </button>

      <div className="transport-list">
        {transports.map((item) => (
          <div className="transport-card" key={item._id}>
            <h3>{item.product}</h3>
            <p>From: {item.pickupLocation}</p>
            <p>To: {item.deliveryLocation}</p>
            <p>Quantity: {item.quantity}</p>
            <p>Vehicle: {item.vehicleType}</p>
            <p>Status: {item.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Transport;
