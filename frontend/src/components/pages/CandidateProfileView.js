import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CandidateProfileView.css";

function CandidateProfileView() {

  const navigate = useNavigate();
  const profile = JSON.parse(localStorage.getItem("profile"));

  if (!profile) {
    return <h2 style={{ textAlign: "center" }}>No Profile Data</h2>;
  }

  return (
    <div className="view-page">

      {/* Top bar */}
      <div className="view-topbar">
        <Link to="/home" className="home-btn">🏠 Home</Link>
        <h3>My Profile</h3>

        <button 
          className="edit-btn"
          onClick={() => navigate("/candidate-profile")}
        >
          ✏️ Edit
        </button>
      </div>

      <div className="view-container">

        {/* LEFT SIDE */}
        <div className="left-view">

          <div className="profile-image">
            {profile.profile_image ? (
              <img
                src={
                  profile.profile_image.startsWith("http")
                    ? profile.profile_image
                    : `http://127.0.0.1:8000${profile.profile_image}`
                }
                alt="profile"
              />
            ) : (
              <div className="avatar">👤</div>
            )}
          </div>

          {profile.resume && (
            <button
              className="resume-btn"
              onClick={() =>
                window.open(
                  profile.resume.startsWith("http")
                    ? profile.resume
                    : `http://127.0.0.1:8000${profile.resume}`,
                  "_blank"
                )
              }
            >
              📄 View Resume
            </button>
          )}

        </div>

        {/* RIGHT SIDE */}
        <div className="right-view">

          <h2>{profile.headline || "No Headline"}</h2>
          <p className="tagline">Professional Candidate Profile</p>

          <div className="info-box">
            <strong>📞 Phone</strong>
            <p>{profile.phone || "-"}</p>
          </div>

          <div className="info-box">
            <strong>📍 Address</strong>
            <p>{profile.address || "-"}</p>
          </div>

          <div className="info-box">
            <strong>🎓 10th</strong>
            <p>{profile.tenth || "-"}</p>
          </div>

          <div className="info-box">
            <strong>🎓 12th</strong>
            <p>{profile.twelfth || "-"}</p>
          </div>

          <div className="info-box">
            <strong>🎓 Degree</strong>
            <p>{profile.degree || "-"}</p>
          </div>

          <div className="info-box">
            <strong>💡 Skills</strong>
            <p>{profile.skills || "-"}</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default CandidateProfileView;