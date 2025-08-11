import React from "react";
import "../css/navbar.css";
import signupImage from "../../images/siallogo.jpeg";

const Navbar = () => {
  return (
    <div className="navbar">
<div className="navbar-logo">
  <img src={signupImage} alt="FactoryZone Logo" className="logo-img" />
</div>
      <div className="nav-links">
        <a className="nav-link" href="/homepage">Home</a>
        <a className="nav-link" href="/products">Category</a>
        <a className="nav-link" href="/factories">Factory</a>
                <a className="nav-link" href="/about_us">About Us</a>
                        <a className="nav-link" href="/chatbot">Chatbot</a>


      </div>
    </div>
  );
};

export default Navbar;
