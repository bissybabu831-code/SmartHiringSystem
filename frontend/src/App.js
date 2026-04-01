import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./components/pages/Register";
import Login from "./components/pages/Login";
import RecruiterDashboard  from "./components/pages/RecruiterDashboard";
import RecruiterPage from "./components/pages/RecruiterPage";
import MyJobs from "./components/pages/MyJobs";
import CandidateProfile from "./components/pages/CandidateProfile";
import CandidateProfileView from "./components/pages/CandidateProfileView";
import CandidateHome from "./components/pages/CandidateHome";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/recruiter" element={<RecruiterDashboard/>}/>
        <Route path="/page" element={<RecruiterPage/>}/>
        <Route path="/recruiter/my-jobs" element={<MyJobs />} />
        <Route path="/candidate" element={<CandidateProfile />} />
        <Route path="/candidate-profile-view" element={<CandidateProfileView />} />
        <Route path="/home" element={<CandidateHome />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;