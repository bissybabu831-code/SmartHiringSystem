import React from "react";
import { useNavigate } from "react-router-dom";
import "./CandidateHome.css";

function CandidateHome() {

  const navigate = useNavigate();
  const profile = JSON.parse(localStorage.getItem("profile"));

  return (
    <div className="home-wrapper">

      {/* NAVBAR */}
      <div className="navbar">

        <div className="logo">SmartHire</div>

        <div className="nav-icons">
          <span onClick={() => navigate("/home")}>🏠 Home</span>
          <span>💼 Jobs</span>
          <span>👥 Network</span>
          <span>🔔 Notifications</span>
        </div>

        <input 
          className="search"
          placeholder="Search jobs..."
        />

        <div 
          className="profile-mini"
          onClick={() => navigate("/candidate-profile-view")}
        >
          <div className="mini-avatar">👤</div>
          <p>{profile?.headline}</p>
        </div>

      </div>


      {/* BODY */}
      <div className="home-body">

        {/* LEFT PROFILE */}
        <div className="left-sidebar">

          <div className="profile-card">
            <div className="cover"></div>
            <div className="avatar">👤</div>

            <h3>{profile?.headline}</h3>
            <p>{profile?.skills}</p>

            <button
              onClick={() => navigate("/candidate-profile-view")}
            >
              View Profile
            </button>

          </div>

        </div>


        {/* CENTER FEED */}
        <div className="feed">

  <div className="create-post">
    <input placeholder="Search for jobs..." />
  </div>

          {/* JOB CARD */}
          <div className="job-post">
            <h4>Company • Full-time • Kochi</h4>
            <h3>Junior Software Developer</h3>
            <p>
              Job Details: Develop and maintain software applications
              based on project requirements.
            </p>

            <div className="job-actions">
              <button>Apply</button>
              <button>Save</button>
            </div>
          </div>

          <div className="job-post">
            <h4>Company • Remote</h4>
            <h3>React Developer</h3>
            <p>
              Looking for fresher React developer with HTML CSS knowledge
            </p>

            <div className="job-actions">
              <button>Apply</button>
              <button>Save</button>
            </div>
          </div>

        </div>


        {/* RIGHT SIDEBAR */}
        <div className="right-sidebar">

          <div className="suggestion">
            <h4>Suggested Jobs</h4>
            <p>Frontend Developer</p>
            <p>Python Developer</p>
            <p>UI Designer</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default CandidateHome;