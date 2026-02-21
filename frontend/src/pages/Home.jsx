import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!token) {
    return (
      <div className="flex justify-center items-center h-screen flex-col gap-4">
        <h5 className="text-3xl text-blue-500">Home</h5>
        <p>You need to log in to view this page.</p>
        <div className="flex gap-4">
          <Link to="/login" className="text-blue-500 underline">
            Login
          </Link>
          <Link to="/register" className="text-blue-500 underline">
            Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-screen flex-col gap-4">
      <h5 className="text-3xl text-blue-500">Home</h5>
      <p>
        Welcome, <strong>{user?.username || "User"}</strong>!
      </p>
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
};

export default Home;
