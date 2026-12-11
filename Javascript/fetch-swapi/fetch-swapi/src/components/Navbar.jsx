import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const navStyle = {
    display: "flex",
    gap: "20px",
    padding: "12px 20px",
    backgroundColor: "#222",
    marginBottom: "20px",
  };

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#ffe81f" : "#fff",
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav style={navStyle}>
      <NavLink to="/" style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/users" style={linkStyle}>
        Users
      </NavLink>
    </nav>
  );
}

export default Navbar;
