import React from "react";
import { Link } from "react-router-dom";
import "./RecruiterPage.css";

function RecruiterPage() {
  return (
    <div className="recruiter-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>Employer</h2>

        <Link to="/recruiter">Dashboard</Link>
        <Link to="/recruiter/profile">My Profile</Link>
        <Link to="/recruiter">Post Job</Link>
        <Link to="/recruiter/my-jobs">My Jobs</Link>

        <button className="logout-btn">Logout</button>
      </div>

      {/* Main Content */}
      <div className="main-content">

        <div className="top-header">
          <h2>Welcome, Employer 👋</h2>
          <span>Company: Your Company</span>
        </div>

        {/* Cards */}
        <div className="stats">
          <div className="card">
            <h3>12</h3>
            <p>Jobs Posted</p>
          </div>

          <div className="card">
            <h3>48</h3>
            <p>Applications</p>
          </div>

          <div className="card">
            <h3>120</h3>
            <p>Followers</p>
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="recent-jobs">
          <h3>Quick Actions</h3>

          <div className="action-buttons">
            <Link to="/recruiter" className="post-btn">
              + Post New Job
            </Link>

            <Link to="/recruiter/my-jobs" className="view-btn">
              View My Jobs
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default RecruiterPage;