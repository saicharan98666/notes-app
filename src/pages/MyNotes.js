import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./MyNotes.css";

function MyNotes() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  // ⚡ FAST FETCH WITH CACHE
  const fetchNotes = async () => {
    const cached = localStorage.getItem("notes");

    if (cached) {
      setNotes(JSON.parse(cached));
    }

    try {
      const res = await API.get("/notes");
      setNotes(res.data);
      localStorage.setItem("notes", JSON.stringify(res.data));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ⭐ OPTIMIZED SEARCH
  const filteredNotes = useMemo(() => {
    return notes.filter((n) =>
      n.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [notes, search]);

  const openNote = (note) => {
    if (note.file) {
      window.open(
        `http://localhost:5000/uploads/${note.file}`,
        "_blank"
      );
    } else {
      alert(note.content);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="page">

      {/* 🔵 NAVBAR */}
      <div className="navbar">
        <h1 className="logo">NOTES</h1>

        <div className="menu">
          <span onClick={() => navigate("/welcome")}>Home</span>
          <span onClick={() => navigate("/dashboard")}>Create Note</span>
          <span className="active">My Notes</span>
        </div>

        {/* ⭐ USER INFO */}
        <div className="userSection">
          <div className="userInfo">
            <div className="nameText">
              <strong>Name:</strong> {user?.name}
            </div>
            <div className="emailText">
              <strong>Email:</strong> {user?.email}
            </div>
          </div>

          <button className="logoutBtn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* 🔎 SEARCH */}
      <div className="searchBox">
        <input
          placeholder="Search files..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 📂 NOTES CARDS */}
      <div className="notesContainer">
        {filteredNotes.map((note) => (
          <div key={note._id} className="noteCardNew">

            {/* HEADER */}
            <div className="noteHeader">
              <div className="fileIconNew">📄</div>

              <div>
                {/* ⭐ TITLE LABEL */}
                <h3 className="noteTitle">
                  <span className="label">Title:</span> {note.title}
                </h3>

                {/* ⭐ CONTENT LABEL */}
                <p className="noteContent">
                  <span className="label">Content:</span> {note.content}
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="noteActions">
              <button
                className="viewBtn"
                onClick={() => openNote(note)}
              >
                View
              </button>

              {note.file && (
                <a
                  href={`http://localhost:5000/uploads/${note.file}`}
                  target="_blank"
                  rel="noreferrer"
                  className="downloadBtn"
                >
                  Download
                </a>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default MyNotes;
