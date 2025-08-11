import React, { useState } from "react";
import axios from "axios";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";
import "../css/fac_entry.css";

const AdminFactoryEntry = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: null,
    rating: "0",
  });

  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    setMessage("");

    try {
      let imageUrl = "";

      if (formData.image) {
        const data = new FormData();
        data.append("file", formData.image);
        data.append("upload_preset", "images");

        const response = await axios.post(
          "https://api.cloudinary.com/v1_1/dihaynvq1/image/upload",
          data
        );

        imageUrl = response.data.secure_url;
      }

      const factoryData = {
        name: formData.name,
        description: formData.description,
        imageUrl: imageUrl,
        rating: parseFloat(formData.rating),
        createdAt: new Date(),
      };

      await addDoc(collection(db, "factories"), factoryData);

      setMessage("Factory added successfully!");
      setFormData({ name: "", description: "", image: null, rating: "0" });
    } catch (error) {
      console.error("Error uploading factory:", error);
      setMessage("Error uploading factory.");
    }

    setUploading(false);
  };

  return (
    <div className="factory-intro-container">
      <div className="factory-intro-content">
        <h1>Add New Factory</h1>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label>Factory Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Factory Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
              style={{ padding: "10px", width: "100%", borderRadius: "8px" }}
            ></textarea>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Factory Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              required
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Factory Rating</label>
            <select
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              required
              style={{ padding: "10px", width: "100%", borderRadius: "8px" }}
            >
              <option value="0">0 - No rating</option>
              <option value="1">1 ★</option>
              <option value="2">2 ★★</option>
              <option value="3">3 ★★★</option>
              <option value="4">4 ★★★★</option>
              <option value="4.5">4.5 ★★★★½</option>
              <option value="5">5 ★★★★★</option>
            </select>
          </div>

          <button type="submit" className="explore-btn" disabled={uploading}>
            {uploading ? "Uploading..." : "Submit Factory"}
          </button>
        </form>

        {message && (
          <p
            style={{
              marginTop: "15px",
              color: message.includes("successfully") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminFactoryEntry;
