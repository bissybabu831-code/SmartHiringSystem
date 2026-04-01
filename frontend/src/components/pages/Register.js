import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
//import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Register.css";

function Register() {

  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async () => {

    // validation
    if (
      !formData.username ||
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

    const payload = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      role: formData.role
    };

    try {
      await axios.post("http://127.0.0.1:8000/api/register/", payload);
      alert("Registration Successful");
      navigate("/login");

    } catch (error) {
      console.log(error.response?.data);
      alert("Error in registration");
    }
  };

  return (
    <div className="auth-container">

      <div className="left-side">
        <div className="auth-box">
          {/* TOP LOGIN LINK */}
          <div className="top-login">
            Already have an account? 
            <Link to="/login"> Login</Link>
          </div>

          <h2>Smart Hiring System</h2>

          <input
  name="username"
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
            <span onClick={() => setShowPassword(!showPassword)}>👁️</span>
          </div>

          <div className="password-field">
            <input
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              onChange={handleChange}
            />
            <span onClick={() => setShowPassword(!showPassword)}>👁️</span>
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
  checked={agree}
  onChange={(e) => setAgree(e.target.checked)}
/>
            
            <label>I agree to Terms & Conditions</label>
          </div>

          <button className="auth-btn" onClick={handleSignup}>
            Create Account
          </button>

        </div>
      </div>

      <div className="right-side">
        <div className="overlay">
          <h1>Welcome</h1>
        </div>
      </div>

    </div>
  );
}

export default Register;