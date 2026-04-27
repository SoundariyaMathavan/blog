import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./pages/Header";
import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Saved from "./pages/Saved";
import BlogDetails from "./BlogDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddBlog from "./pages/Add";
import AuthorPage from "./pages/AuthorPage";
import { AuthProvider } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import EditBlog from "./pages/EditBlog";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Header />

        {/* Toast container in corner, invisible in layout */}
     
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<Layout />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/add" element={<AddBlog />} />
          <Route path="/author/:id" element={<AuthorPage />} />
          <Route path="/edit/:id" element={<EditBlog />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
