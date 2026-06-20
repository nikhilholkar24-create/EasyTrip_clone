import React from "react";
import "./navbar.css";
import logo from "/src/assets/logo1.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <img src={logo} alt="logo" />
        </div>

        <h1 className="a">EasyTrip</h1>

        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/services">Services</Link></li>

        </ul>
      </nav>
    </>
  );
};

export default Navbar;