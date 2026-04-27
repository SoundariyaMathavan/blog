import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "./Header.css";

function Header() {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:8000/login/logout");
      setIsLoggedIn(false);
      window.alert("🚪 Logged out successfully!");
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      window.alert("⚠️ Logout failed. Try again.");
    }
  };

  return (
    <nav className="nav-bar">
      <Link to="/">Home</Link>
      <Link to="/blogs">Blogs</Link>
      <Link to="/add">Add</Link>
      <Link to="/saved">Saved</Link>
      {isLoggedIn && <Link to="/dashboard">Dashboard</Link>}

      {!isLoggedIn && <Link to="/login">Login</Link>}
      {!isLoggedIn && <Link to="/register">Register</Link>}
      {isLoggedIn && <button onClick={handleLogout}>Logout</button>}
      
    </nav>
  );
}

export default Header;
