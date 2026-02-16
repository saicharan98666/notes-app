import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import WelcomeDashboard from "./pages/WelcomeDashboard";
import MyNotes from "./pages/MyNotes"; // ⭐ NEW PAGE

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        {/* ⭐ FIRST SCREEN AFTER LOGIN */}
        <Route
          path="/welcome"
          element={
            <PrivateRoute>
              <WelcomeDashboard />
            </PrivateRoute>
          }
        />

        {/* ⭐ CREATE NOTE PAGE */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* ⭐ MY NOTES PAGE */}
        <Route
          path="/my-notes"
          element={
            <PrivateRoute>
              <MyNotes />
            </PrivateRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
