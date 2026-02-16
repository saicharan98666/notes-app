import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    content: "",
    file: null,
  });

  // ⚡ FAST FETCH WITH CACHE
  const fetchNotes = async () => {
    // ⭐ Load cached notes instantly
    const cached = localStorage.getItem("notes");

    if (cached) {
      setNotes(JSON.parse(cached));
    }

    // ⭐ Then update from backend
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

  // ⭐ OPTIMIZED SEARCH (FAST)
  const filteredNotes = useMemo(() => {
    return notes.filter((note) =>
      note.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [notes, search]);

  // ⭐ HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setForm({ ...form, file: e.target.files[0] });
  };

  // ⭐ ADD NOTE
  const addNote = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("content", form.content);
    if (form.file) data.append("file", form.file);

    try {
      await API.post("/notes", data);
      fetchNotes();
      setForm({ title: "", content: "", file: null });
    } catch (err) {
      console.error(err);
    }
  };

  // ⭐ DELETE NOTE
  const deleteNote = async (id) => {
    await API.delete(`/notes/${id}`);
    fetchNotes();
  };

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="dashPage">

      {/* 🔵 NAVBAR */}
      <div className="navbar">

        <h1 className="logo">NOTES</h1>

        <div className="menu">
          <span onClick={() => navigate("/welcome")}>Home</span>

          <span
            style={{ color: "#2563eb", fontWeight: "700" }}
            onClick={() => navigate("/dashboard")}
          >
            Create Note
          </span>

          <span onClick={() => navigate("/my-notes")}>My Notes</span>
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

          <button className="logoutBtn" onClick={logoutHandler}>
            Logout
          </button>

        </div>
      </div>

      {/* 🔎 SEARCH */}
      <div className="searchBox">
        <input
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ⭐ ADD NOTE FORM */}
      <form className="noteForm" onSubmit={addNote}>
        <h2>Add Note</h2>

        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="content"
          placeholder="Content"
          value={form.content}
          onChange={handleChange}
          required
        />

        <input type="file" onChange={handleFile} />

        <button>Add Note</button>
      </form>

      {/* ⭐ NOTES GRID */}
      <div className="notesGrid">
        {filteredNotes.map((note) => (
          <div key={note._id} className="noteCard">

            <h3>
              <span style={{ color: "#2563eb" }}>Title:</span>{" "}
              {note.title}
            </h3>

            <p>
              <span style={{ color: "#2563eb", fontWeight: "600" }}>
                Content:
              </span>{" "}
              {note.content}
            </p>

            <div className="cardActions">
              <button
                className="deleteBtn"
                onClick={() => deleteNote(note._id)}
              >
                Delete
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

export default Dashboard;
