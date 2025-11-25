import React, { useState } from "react";
import "../components-styles/Header.css";
import { Link } from "react-router-dom";
import profile from"../photos/profile.jpg"
export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Burger Icon */}
      <div id="menu" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <header className={open ? "toggle" : ""}>
        <div className="user">
          <img src={profile} alt="profile" />
          <h3 className="name"> Crystller B. Ortiz</h3>
        </div>

        <nav className="navbar">
          <ul className="nav-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/education">Education</Link></li>
          </ul>
        </nav>
      </header>
    </>
  );
}
