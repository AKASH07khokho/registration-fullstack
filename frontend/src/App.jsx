import React, { useState } from "react";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "akash",
    password: "12345"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Send data to backend API
    axios.post("http://127.0.0.1:5000/register", formData)
      .then(response => {
        alert("Registration successful!");
        setFormData({ name: "akash", password: "12345" }); // reset form
      })
      .catch(error => {
        console.error("Error:", error);
        alert("Registration failed!");
      });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Name:</label><br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Password:</label><br />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <button type="submit" style={{ padding: "10px 15px" }}>
          Register
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;