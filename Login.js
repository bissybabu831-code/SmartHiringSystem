import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/api/login/", formData);
      alert("Login Successful");
    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
        

      <div className="login-left">
        <div className="login-box">

          <h2>Smart Hiring System</h2>
          <p className="subtitle">
            Login to continue your job search journey
          </p>

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              👁️
            </span>
          </div>

          <div className="forgot">
  <a href="#">Forgot Password?</a>
</div>

<div className="register-link">
  Don't have an account? <Link to="/">Create Account</Link>
</div>

        </div>
      </div>

      <div className="right-side">
        <div className="overlay">
          <h1>Welcome Back</h1>
          <p>Access your dashboard and apply for jobs</p>
        </div>
      </div>

    </div>
  );
}

export default Login;