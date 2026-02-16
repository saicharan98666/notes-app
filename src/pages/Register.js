import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 SIGNUP VALIDATION
  const validateRegister = () => {

  // 👤 NAME VALIDATION (letters + numbers + spaces)
  if (!form.name.match(/^[A-Za-z0-9 ]{3,}$/)) {
    alert("Name must contain letters or numbers (min 3 characters)");
    return false;
  }

  // 📧 EMAIL FORMAT CHECK
  const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailFormat.test(form.email)) {
    alert("Email format is wrong");
    return false;
  }

  // 📧 GMAIL ONLY CHECK
  if (!form.email.endsWith("@gmail.com")) {
    alert("Email must end with @gmail.com");
    return false;
  }

  // 🔐 STRONG PASSWORD
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!passwordRegex.test(form.password)) {
    alert(
      "Password must be strong (8 chars, uppercase, lowercase, number, special char)"
    );
    return false;
  }

  return true;
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ⭐ CHECK VALIDATION FIRST
    if (!validateRegister()) return;

    try {
      await API.post("/auth/register", form);

      alert("Registered successfully");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg">
            Create Account
          </button>
        </form>

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
