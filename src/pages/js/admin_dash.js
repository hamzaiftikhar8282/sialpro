import React from "react";
import "../css/admin_dash.css";
import Footer from "./footer";

const AdminIntroPage = () => {
  return (
    <div>
      {/* Embedded Admin Navbar */}
      <nav className="navbar">
        <div className="logo">SialPro Admin</div>
        <div className="nav-links">
          <a href="/" className="nav-link">Home</a>
          <a href="/product_entry" className="nav-link">Product</a>
          <a href="/fac_entry" className="nav-link">Factory</a>
          <a href="/logout" className="nav-link">Logout</a>
        </div>
      </nav>

      <div className="admin-intro-container">
        <div className="admin-intro-content">
          <h1>Welcome to the Admin Dashboard</h1>
          <p>
            Manage your industrial operations with complete control. Track progress, monitor factory output,
            assign tasks, and ensure smooth communication across all departments. 
            SialPro empowers you with tools to lead innovation.
          </p>
          <a href="/explore" className="admin-explore-btn">Explore Features</a>
        </div>
      </div>

      {/* Admin Feature Summary Section */}
      <div className="admin-summary-section">
        <h2>Admin Tools & Insights</h2>
        <div className="admin-card-grid">
          <div className="admin-card">
            <h3>Factory Overview</h3>
            <p>Monitor active production units, equipment status, and factory-level performance in real time.</p>
          </div>
          <div className="admin-card">
            <h3>User Management</h3>
            <p>Manage user roles, approve new signups, and maintain control over platform access.</p>
          </div>
          <div className="admin-card">
            <h3>Reports & Analytics</h3>
            <p>Generate reports on efficiency, safety compliance, and workforce productivity instantly.</p>
          </div>
          <div className="admin-card">
            <h3>Inventory Control</h3>
            <p>Track raw materials, shipments, and manage supply chain needs from one place.</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminIntroPage;
