import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";
import "../css/products.css";

const AllProductsByCategory = () => {
  const [products, setProducts] = useState([]);
  const [equipment, setEquipment] = useState([]);

  const productCategories = [
    "Sports Goods",
    "Leather Industry",
    "Surgical Goods",
    "Musical Instruments",
    "Textile and Apparel",
    "Cutlery Production",
  ];

  const equipmentCategories = [
    "Machinery",
    "Tools",
    "Electrical Equipment",
    "Safety Gear",
    "Packaging Equipment",
    "Miscellaneous",
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productSnapshot = await getDocs(collection(db, "products"));
        const productList = productSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productList);

        const equipmentSnapshot = await getDocs(collection(db, "other_equipment"));
        const equipmentList = equipmentSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setEquipment(equipmentList);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="product-page-container">
      <h1 className="page-heading">All Products</h1>

      {/* Products Section */}
      {productCategories.map((category) => {
        const filtered = products.filter((p) => p.category === category);
        return filtered.length > 0 ? (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="product-row">
              {filtered.map((product) => (
                <div key={product.id} className="product-card">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="product-image"
                  />
                  <p className="product-name">{product.name}</p>
                  <Link to={`/product/${product.id}`} className="detail-button">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ) : null;
      })}

      <hr style={{ margin: "50px 0", borderTop: "2px solid #aaa" }} />
      <h1 className="page-heading">Other Equipment</h1>

      {/* Equipment Section */}
      {equipmentCategories.map((category) => {
        const filtered = equipment.filter((e) => e.category === category);
        return filtered.length > 0 ? (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="product-row">
              {filtered.map((item) => (
                <div key={item.id} className="product-card">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="product-image"
                  />
                  <p className="product-name">{item.name}</p>
                  <Link to={`/equipment/${item.id}`} className="detail-button">
                    View Details
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ) : null;
      })}
    </div>
  );
};

export default AllProductsByCategory;
