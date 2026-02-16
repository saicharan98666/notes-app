import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 bg-white shadow-sm">

        <h1 className="text-2xl font-bold text-blue-600">
          NOTES
        </h1>

        <div className="space-x-4">

          {/* ⭐ FIXED SIGN IN BUTTON */}
          <Link
            to="/login"
            className="text-gray-700 font-medium hover:text-blue-600"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700"
          >
            Sign Up
          </Link>

        </div>

      </nav>

      {/* HERO SECTION */}
      <div className="flex flex-col items-center text-center px-6 mt-24">

        <h2 className="text-5xl font-bold text-gray-900 mb-6 max-w-3xl">
          Organize your notes and boost productivity
        </h2>

        <p className="text-lg text-gray-600 mb-8 max-w-xl">
          NOTES helps you manage notes, tasks, and ideas in one
          beautiful workspace designed for students and professionals.
        </p>

        <Link
          to="/register"
          className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
        >
          Get Started
        </Link>

      </div>

      {/* FEATURES */}
      <div className="mt-32 px-10 pb-20">

        <h3 className="text-3xl font-bold text-center mb-16">
          Why Choose NOTES?
        </h3>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-xl shadow-md">
            <h4 className="text-xl font-semibold mb-2">
              📒 Smart Notes
            </h4>
            <p className="text-gray-600">
              Create, edit, and organize notes efficiently with a clean interface.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <h4 className="text-xl font-semibold mb-2">
              🔐 Secure Access
            </h4>
            <p className="text-gray-600">
              Your data is protected with authentication and user-specific storage.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">
            <h4 className="text-xl font-semibold mb-2">
              ⚡ Fast & Simple
            </h4>
            <p className="text-gray-600">
              Built with modern technologies for speed and reliability.
            </p>
          </div>

        </div>

      </div>
      
      {/* PREMIUM SIGNATURE */}
<div className="mt-24 pb-12 flex justify-center">
  <div className="bg-white/70 backdrop-blur-lg px-8 py-4 rounded-2xl shadow-lg border border-blue-100 transition hover:scale-105 hover:shadow-xl">

    <p className="text-gray-700 text-lg">
      Crafted with ❤️ by{" "}
      <span className="font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        Sai Charan
      </span>
    </p>

    <p className="text-sm text-gray-500 text-center mt-1">
      Full Stack Developer • NOTES
    </p>

  </div>
</div>


    </div>
    
  );
};

export default Home;
