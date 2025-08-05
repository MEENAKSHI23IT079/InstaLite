// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const profilePic = 'https://i.pravatar.cc/150?img=5'; // or use your own path like '../assets/profile.jpg'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">Login</Link>
        <Link to="/signup">Sign Up</Link>
        <Link to="/feed">Feed</Link>
        <Link to="/upload">Upload</Link>
      </div>
      <div className="text-center" >InstaLite</div>
      <div className="profile">
        <img src={profilePic} alt="Profile" className="profile-pic" />
        <span className="username">Meenakshi</span>
      </div>
    </nav>
  );
};

export default Navbar;
