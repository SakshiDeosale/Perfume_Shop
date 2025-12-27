import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/ReviewSection.css"; // Separate CSS file

const ReviewSection = ({ productId }) => {
  const [reviews, setReviews] = useState([]);
  const [user, setUser] = useState(""); // User's name
  const [rating, setRating] = useState(5); // Default rating
  const [comment, setComment] = useState(""); // Review comment
  const [loading, setLoading] = useState(true);

  // Fetch Reviews
  useEffect(() => {
    axios.get(`http://localhost:5000/api/reviews/${productId}`)
      .then((res) => {
        setReviews(res.data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching reviews:", err));
  }, [productId]);

  // Submit Review
  const submitReview = (e) => {
    e.preventDefault();
    const newReview = { productId, user, rating, comment };
    
    axios.post("http://localhost:5000/api/reviews", newReview)
      .then((res) => {
        setReviews([...reviews, res.data]); // Update UI instantly
        setUser("");
        setRating(5);
        setComment("");
      })
      .catch((err) => console.error("Error adding review:", err));
  };

  // Delete Review
  const deleteReview = (id) => {
    axios.delete(`http://localhost:5000/api/reviews/${id}`)
      .then(() => {
        setReviews(reviews.filter((review) => review._id !== id)); // Remove from UI
      })
      .catch((err) => console.error("Error deleting review:", err));
  };

  return (
    <div className="review-section">
      <h2>Customer Reviews</h2>

      {/* Add Review Form */}
      <form className="review-form" onSubmit={submitReview}>
        <input
          type="text"
          placeholder="Your Name"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          required
        />
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          {[...Array(5)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1} Stars
            </option>
          ))}
        </select>
        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
        <button type="submit">Submit Review</button>
      </form>

      {/* Display Reviews */}
      <div className="review-list">
        {loading ? <p>Loading reviews...</p> : null}
        {reviews.length === 0 && !loading && <p>No reviews yet.</p>}
        {reviews.map((review) => (
          <div key={review._id} className="review-card">
            <h4>{review.user}</h4>
            <p className="review-rating">{"⭐".repeat(review.rating)}</p>
            <p>{review.comment}</p>
            <button className="delete-btn" onClick={() => deleteReview(review._id)}>🗑 Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;
