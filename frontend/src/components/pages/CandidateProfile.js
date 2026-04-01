import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CandidateProfile.css";

function CandidateProfile() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    headline: "",
    phone: "",
    address: "",
    tenth: "",
    twelfth: "",
    degree: "",
    skills: "",
    resume: null,
  });

  // JWT token
  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setForm({ ...form, resume: e.target.files[0] });
  };

  const handleSubmit = async () => {
  const token = localStorage.getItem("token");

  const data = new FormData();

  data.append("headline", form.headline);
  data.append("phone", form.phone);
  data.append("address", form.address);

  // separate education fields
  data.append("tenth", form.tenth);
  data.append("twelfth", form.twelfth);
  data.append("degree", form.degree);

  data.append("skills", form.skills);

  if (form.resume) {
    data.append("resume", form.resume);
  }

  try {
    const res = await axios.put(
      "http://127.0.0.1:8000/candidate/profile/",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    localStorage.setItem("profile", JSON.stringify(res.data));
    navigate("/candidate-profile-view");

  } catch (err) {
    console.log(err.response?.data);
    alert("Profile cannot create");
  }
};
  return (
    <div className="candidate-wrapper">

      <div className="profile-header">
        <div className="overlay">
          <div className="avatar">👤</div>
          <h2>Candidate Profile</h2>
          <p>Build your professional resume</p>
        </div>
      </div>

      <div className="profile-form">

        <input name="headline" placeholder="Profile Headline" onChange={handleChange}/>
        <input name="phone" placeholder="Phone Number" onChange={handleChange}/>
        <input name="address" placeholder="Address" onChange={handleChange}/>

        <h4>Education</h4>
        <input name="tenth" placeholder="10th Details" onChange={handleChange}/>
        <input name="twelfth" placeholder="12th Details" onChange={handleChange}/>
        <input name="degree" placeholder="Degree Details" onChange={handleChange}/>

        <input name="skills" placeholder="Skills" onChange={handleChange}/>
        <input type="file" onChange={handleFile}/>

        <button onClick={handleSubmit}>
          Create Your Profile
        </button>

      </div>

    </div>
  );
}

export default CandidateProfile;