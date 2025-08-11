import React, { useState } from "react";
import axios from "axios";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";
import "../css/product_entry.css";

const AdminProductEntry = () => {
  // First form: Product Entry
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    image: null,
  });
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const categories = [
    "Sports Goods",
    "Leather Industry",
    "Surgical Goods",
    "Musical Instruments",
    "Textile and Apparel",
    "Cutlery Production",
  ];

  // Second form: Other Equipment Entry
  const [equipmentData, setEquipmentData] = useState({
    category: "",
    name: "",
    image: null,
  });
  const [uploadingEquipment, setUploadingEquipment] = useState(false);
  const [equipmentMessage, setEquipmentMessage] = useState("");

  const equipmentCategories = [
    "Machinery",
    "Tools",
    "Electrical Equipment",
    "Safety Gear",
    "Packaging Equipment",
    "Miscellaneous",
  ];

  const handleChange = (e, isEquipment = false) => {
    const { name, value, files } = e.target;
    const update = { ...(!isEquipment ? formData : equipmentData) };
    update[name] = files ? files[0] : value;

    if (isEquipment) setEquipmentData(update);
    else setFormData(update);
  };

  const handleSubmit = async (e, isEquipment = false) => {
    e.preventDefault();

    if (isEquipment) {
      setUploadingEquipment(true);
      setEquipmentMessage("");
    } else {
      setUploading(true);
      setMessage("");
    }

    try {
      const currentData = isEquipment ? equipmentData : formData;
      let imageUrl = "";

      if (currentData.image) {
        const data = new FormData();
        data.append("file", currentData.image);
        data.append("upload_preset", "images");

        const response = await axios.post(
          "https://api.cloudinary.com/v1_1/dihaynvq1/image/upload",
          data
        );

        imageUrl = response.data.secure_url;
      }

      const newItem = {
        category: currentData.category,
        name: currentData.name,
        createdAt: new Date(),
        imageUrl,
      };

      await addDoc(
        collection(db, isEquipment ? "other_equipment" : "products"),
        newItem
      );

      if (isEquipment) {
        setEquipmentMessage("Equipment uploaded successfully!");
        setEquipmentData({ category: "", name: "", image: null });
      } else {
        setMessage("Product uploaded successfully!");
        setFormData({ category: "", name: "", image: null });
      }
    } catch (error) {
      console.error("Error uploading:", error);
      if (isEquipment) setEquipmentMessage("Error uploading equipment.");
      else setMessage("Error uploading product.");
    }

    if (isEquipment) setUploadingEquipment(false);
    else setUploading(false);
  };

  return (
    <div className="factory-intro-container">
      <div className="factory-intro-content">
        <h1>Add New Product</h1>
        <form onSubmit={(e) => handleSubmit(e, false)}>
          <div style={{ marginBottom: "15px" }}>
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={(e) => handleChange(e, false)}
              required
              style={{ padding: "10px", width: "100%", borderRadius: "8px" }}
            >
              <option value="">Select a Category</option>
              {categories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={(e) => handleChange(e, false)}
              required
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Product Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(e) => handleChange(e, false)}
              required
            />
          </div>

          <button type="submit" className="explore-btn" disabled={uploading}>
            {uploading ? "Uploading..." : "Submit Product"}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: "15px", color: message.includes("successfully") ? "green" : "red" }}>
            {message}
          </p>
        )}

        {/* ------------------ OTHER EQUIPMENT FORM ------------------ */}
        <hr style={{ margin: "40px 0", borderTop: "2px solid #ccc" }} />

        <h1>Add Other Equipment</h1>
        <form onSubmit={(e) => handleSubmit(e, true)}>
          <div style={{ marginBottom: "15px" }}>
            <label>Category</label>
            <select
              name="category"
              value={equipmentData.category}
              onChange={(e) => handleChange(e, true)}
              required
              style={{ padding: "10px", width: "100%", borderRadius: "8px" }}
            >
              <option value="">Select Equipment Category</option>
              {equipmentCategories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Equipment Name</label>
            <input
              type="text"
              name="name"
              value={equipmentData.name}
              onChange={(e) => handleChange(e, true)}
              required
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Equipment Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(e) => handleChange(e, true)}
              required
            />
          </div>

          <button type="submit" className="explore-btn" disabled={uploadingEquipment}>
            {uploadingEquipment ? "Uploading..." : "Submit Equipment"}
          </button>
        </form>

        {equipmentMessage && (
          <p style={{ marginTop: "15px", color: equipmentMessage.includes("successfully") ? "green" : "red" }}>
            {equipmentMessage}
          </p>
        )}
      </div>
    </div>
  );
};

export default AdminProductEntry;
