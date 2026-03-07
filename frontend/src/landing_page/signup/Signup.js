import React, { useState } from "react";
import "./Signup.css";
import { useNavigate } from "react-router-dom";


const Signup = () => {

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if(user.password !== user.confirmPassword){
      alert("Passwords do not match");
      return;
    }

    console.log(user);

    // API call here later
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Create your Zerodha Account</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={user.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={user.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">Signup</button>

        </form>
      </div>
    </div>
  );
};

export default Signup;