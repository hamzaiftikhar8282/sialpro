import React from "react";
import "../css/about_us.css";

const AboutUs = () => {
  return (
    <div className="about-container">
      <h1 className="page-heading">About Us</h1>

      <section className="about-section">
        <h2 className="section-title">Our Story</h2>
        <p className="about-text">
          Welcome to <strong>Our Company</strong>! We started with a mission to
          bring the best products and services to our valued customers. With
          passion, dedication, and creativity, we have grown into a brand that
          you can trust. Our journey began with a small team of dreamers, and
          today, we are proud to serve thousands of happy clients worldwide.
        </p>
      </section>

      <section className="about-section">
        <h2 className="section-title">Our Mission</h2>
        <p className="about-text">
          We believe in delivering excellence, promoting innovation, and
          building long-term relationships with our customers. Our goal is to
          provide top-quality products at competitive prices while maintaining
          exceptional service standards.
        </p>
      </section>

      <section className="about-section">
        <h2 className="section-title">Our Team</h2>
        <div className="team-row">
          <div className="team-card">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="team-image"
            />
            <h3 className="team-name">John Doe</h3>
            <p className="team-role">CEO & Founder</p>
          </div>
          <div className="team-card">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="team-image"
            />
            <h3 className="team-name">Jane Smith</h3>
            <p className="team-role">Head of Marketing</p>
          </div>
          <div className="team-card">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="team-image"
            />
            <h3 className="team-name">Alex Brown</h3>
            <p className="team-role">Lead Developer</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
