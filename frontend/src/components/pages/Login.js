import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", {
        email: formData.email,
        password: formData.password
      });

      console.log("LOGIN RESPONSE:", res.data);

      // IMPORTANT: clear old tokens
      localStorage.clear();

      // Save ACCESS token
localStorage.setItem("token", res.data.access);
localStorage.setItem("role", res.data.role);

alert("Login successful ✅");

// Role based navigation
if (res.data.role === "recruiter") {

  navigate("/page");

} else {

  // candidate → check profile
  try {

    const profileRes = await axios.get(
      "http://127.0.0.1:8000/candidate/profile/",
      {
        headers: {
          Authorization: `Bearer ${res.data.access}`
        }
      }
    );

    if (profileRes.data && profileRes.data.headline) {
      localStorage.setItem("profile", JSON.stringify(profileRes.data));
      navigate("/candidate-profile-view");
    } else {
      navigate("/candidate-profile");
    }

  } catch (err) {
    // profile not created
    navigate("/candidate-profile");
  }

}
    } catch (error) {
      console.log("LOGIN ERROR:", error.response?.data);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-box">
          <h2>Smart Hiring System</h2>
          <p className="subtitle">Login to continue your job search journey</p>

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
            <span
              style={{ cursor: "pointer" }}
              onClick={() => setShowPassword(!showPassword)}
            >
              👁️
            </span>
          </div>

          <div className="forgot">
            <a href="#">Forgot Password?</a>
          </div>

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>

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