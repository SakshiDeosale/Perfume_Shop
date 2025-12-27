import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/ProductCard.css"; // Keep your existing CSS
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa"; // Import star icons

const ProductCard = ({ product }) => {
  // State to store the product rating
  const [rating, setRating] = useState(0);

  // Max stars for rating
  const maxStars = 5;

  // Set a random rating on page load
  useEffect(() => {
    // Random rating between 1 and 5
    const randomRating = Math.floor(Math.random() * maxStars) + 1;
    setRating(randomRating);
  }, [product._id]); // Ensuring this is set per product

  // Handle user click on stars
  const handleRatingClick = (newRating) => {
    setRating(newRating);
  };

  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <div className="image-container">
        <img src={`http://localhost:5000${product.image}`} alt={product.name} />
      </div>
      <div className="product-details">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <span className="product-price">${product.price}</span>

        {/* Rating Stars Section */}
        <div className="product-rating">
          {[...Array(maxStars)].map((_, index) => (
            <span key={index} onClick={() => handleRatingClick(index + 1)}>
              {rating >= index + 1 ? (
                <FaStar color="#FFD700" /> // Full star
              ) : rating >= index + 0.5 ? (
                <FaStarHalfAlt color="#FFD700" /> // Half star
              ) : (
                <FaRegStar color="#FFD700" /> // Empty star
              )}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
