import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WelcomeDashboard.css";

function WelcomeDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // ⭐ AVATAR STATE (NEW)
  const [avatar, setAvatar] = useState(
    localStorage.getItem("avatar") || ""
  );

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/login");
  };

  // ⭐ CHANGE AVATAR (NEW)
  const changeAvatar = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatar(url);
      localStorage.setItem("avatar", url);
    }
  };

  return (
    <div className="page">

      {/* 🔵 NAVBAR */}
      <div className="navbar">
        <h1 className="logo">NOTES</h1>

        <div className="menu">
          <span className="active">Home</span>
          <span onClick={() => navigate("/dashboard")}>Create Note</span>
          <span onClick={() => navigate("/my-notes")}>My Notes</span>
        </div>

        {/* ⭐ USER SECTION WITH AVATAR */}
        <div className="userSection">

          {/* 👤 AVATAR (NEW) */}
          <div className="avatarWrapper">
            <img
              src={
                avatar ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="avatar"
              className="avatar"
              onClick={() => document.getElementById("avatarInput").click()}
            />

            <input
              type="file"
              id="avatarInput"
              onChange={changeAvatar}
              hidden
            />
          </div>

          <div>
            <div className="username">{user?.name}</div>
            <div className="email">{user?.email}</div>
          </div>

          <button className="logoutBtn" onClick={logoutHandler}>
            Logout
          </button>
        </div>
      </div>

      {/* 🔥 SMALL BLUE HERO */}
      <div className="hero">
        <h2>Welcome, {user?.name} 👋</h2>
        <p>Your secure notes workspace to capture ideas.</p>
      </div>

      {/* ⭐ WHITE SECTION WITH CARDS */}
      <div className="features">

        <div
          className="card"
          onClick={() => navigate("/dashboard")}
        >
          ✏️ Create Notes
          <p>Add new notes instantly</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/my-notes")}
        >
          📂 Manage Notes
          <p>Edit and organize notes</p>
        </div>

        <div className="card">
          🔒 Secure Access
          <p>Your notes are protected</p>
        </div>

      </div>

    </div>
  );
}

export default WelcomeDashboard;
