import React from "react";
import "../css/homepage.css";
import Navbar from "./navbar";
import Footer from "./footer";
const FactoryIntroPage = () => {
  return (
    <div>
      <Navbar />
      <div className="factory-intro-container">
        <div className="factory-intro-content">
          <h1>Welcome to Our Industrial Solutions</h1>
          <p>
            Our factories are the backbone of innovation and production. With advanced
            technology and a skilled workforce, we ensure high-quality manufacturing
            for local and global markets. We believe in sustainable growth,
            ethical practices, and customer satisfaction.
          </p>
          <a href="/explore" className="explore-btn">Explore Now</a>
        </div>
      </div>
<Footer/>
    </div>
  );
};

export default FactoryIntroPage;
