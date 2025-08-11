import React from "react";
import "../css/footer.css";
import footerLogo from "../../images/siallogo.jpeg";// Replace with your image

const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="footer-left">
        <img src={footerLogo} alt="Logo" className="footer-logo" />
        <p>Innovating Industry with Modern Solutions</p>
      </div>

      <div className="footer-center">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/explore">Explore</a></li>
          <li><a href="/contact">Contact Us</a></li>
        </ul>
      </div>

      <div className="footer-right">
        <h4>Contact</h4>
        <p>Email: <a href="mailto:factory@example.com">factory@example.com</a></p>
        <p>Phone: +92-300-1234567</p>
        <p>Location: Industrial Area, Lahore</p>
      </div>
    </footer>
  );
};

export default Footer;
