import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase";
import {
  doc,
  getDoc,
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";
import "../css/product_detail.css";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    const fetchProductAndComments = async () => {
      const productRef = doc(db, "products", id);
      const productSnap = await getDoc(productRef);
      if (productSnap.exists()) {
        setProduct({ id: productSnap.id, ...productSnap.data() });
      }

      const q = query(collection(db, "comments"), where("productId", "==", id));
      const querySnapshot = await getDocs(q);
      const commentList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setComments(commentList);
    };

    fetchProductAndComments();
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    await addDoc(collection(db, "comments"), {
      productId: id,
      text: newComment,
      createdAt: serverTimestamp(),
    });

    setNewComment("");
    // Refresh comments
    const q = query(collection(db, "comments"), where("productId", "==", id));
    const querySnapshot = await getDocs(q);
    const updatedComments = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setComments(updatedComments);
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-detail-container">
      <img src={product.imageUrl} alt={product.name} className="detail-image" />
      <h2>{product.name}</h2>
      <p>{product.description || "No description available."}</p>

      <div className="rating-stars">
        {"★".repeat(product.rating || 4)}
        {"☆".repeat(5 - (product.rating || 4))}
      </div>

      <h3>Comments</h3>
      <form onSubmit={handleCommentSubmit} className="comment-form">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a comment..."
          rows={3}
        />
        <button type="submit">Submit</button>
      </form>

      <div className="comments-section">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.id} className="comment-box">
              <p>{comment.text}</p>
            </div>
          ))
        ) : (
          <p>No comments yet.</p>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
