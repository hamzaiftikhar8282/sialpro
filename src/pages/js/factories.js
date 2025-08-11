import React, { useEffect, useState } from "react";
import "../css/factories.css";
import Navbar from "./navbar";
import Footer from "./footer";
import { db } from "../../firebase";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc,
} from "firebase/firestore";

const FactorycataPage = () => {
  const [factories, setFactories] = useState([]);
  const [ratingInputs, setRatingInputs] = useState({});

  // Fetch factories in real-time
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "factories"), (snapshot) => {
      const fetchedFactories = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFactories(fetchedFactories);
    });

    return () => unsub(); // Cleanup listener
  }, []);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    return (
      <>
        {"★".repeat(fullStars)}
        {halfStar && "½"}
        {"☆".repeat(5 - fullStars - (halfStar ? 1 : 0))}
      </>
    );
  };

  const handleRatingChange = async (factoryId, newRating) => {
    try {
      await updateDoc(doc(db, "factories", factoryId), {
        rating: parseFloat(newRating),
      });
      setRatingInputs((prev) => ({ ...prev, [factoryId]: "" }));
    } catch (error) {
      console.error("Error updating rating:", error);
    }
  };

  return (
    <div>
      <Navbar />

      {/* Slider Section */}
      <div className="slider-section">
        <div className="slider-overlay">
          <h1>Welcome to Sialkot Factories</h1>
          <p>Your gateway to innovation, craftsmanship, and global quality.</p>
          <a href="/explore" className="explore-btn">
            Explore Now
          </a>
        </div>
      </div>

      {/* Factories Section */}
      <div className="factories-section">
        <h2 className="section-title">Featured Factories</h2>
        <div className="factories-grid">
          {factories.map((factory) => (
            <div className="factory-card" key={factory.id}>
              <img src={factory.imageUrl} alt={factory.name} />
              <h3>{factory.name}</h3>
              <p>{factory.description}</p>
              <div className="rating">Rating: {renderStars(factory.rating)}</div>

              {/* User Rating Dropdown */}
              <div style={{ marginTop: "10px" }}>
                <label style={{ fontWeight: "bold" }}>Rate this factory: </label>
                <select
                  value={ratingInputs[factory.id] || ""}
                  onChange={(e) =>
                    setRatingInputs((prev) => ({
                      ...prev,
                      [factory.id]: e.target.value,
                    }))
                  }
                >
                  <option value="">Select Rating</option>
                  <option value="1">1 ★</option>
                  <option value="2">2 ★★</option>
                  <option value="3">3 ★★★</option>
                  <option value="4">4 ★★★★</option>
                  <option value="4.5">4.5 ★★★★½</option>
                  <option value="5">5 ★★★★★</option>
                </select>
                <button
                  className="explore-btn"
                  style={{ marginTop: "8px" }}
                  onClick={() =>
                    handleRatingChange(factory.id, ratingInputs[factory.id])
                  }
                  disabled={!ratingInputs[factory.id]}
                >
                  Submit Rating
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FactorycataPage;
