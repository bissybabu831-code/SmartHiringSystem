import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {

    // ✅ validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.role
    ) {
      alert("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!agree) {
      alert("Please accept Terms & Conditions");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/api/register/", formData);
      alert("Registration Successful");

      navigate("/login");

    } catch (error) {
      alert("Error in registration");
    }
  };

  return (
    <div className="auth-container">

      {/* LEFT SIDE FORM */}
      <div className="left-side">
        <div className="auth-box">

          <h2>Smart Hiring System</h2>
          <p className="subtitle">
            Find jobs, apply instantly, and track your applications.
          </p>

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <div className="password-field">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              onChange={handleChange}
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              👁️
            </span>
          </div>

          <div className="password-field">
            <input
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              onChange={handleChange}
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              👁️
            </span>
          </div>

          <select name="role" onChange={handleChange}>
            <option value="">Select Role</option>
            <option value="candidate">Candidate</option>
            <option value="recruiter">Recruiter</option>
            <option value="admin">Admin</option>
          </select>

          <div className="terms">
            <input
              type="checkbox"
              onChange={() => setAgree(!agree)}
            />
            <label>
              I agree to the Terms & Conditions and Privacy Policy
            </label>
          </div>

          <button className="auth-btn" onClick={handleSignup}>
            Create Account
          </button>

        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="right-side">
        <div className="overlay">
          <h1>Welcome to Smart Hiring</h1>
          <p>Discover jobs and build your career</p>
        </div>
      </div>

    </div>
  );
}

export default Register;