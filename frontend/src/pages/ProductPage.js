import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/ProductPage.css"; // Import CSS
import ReviewSection from "../components/ReviewSection"; // Import the Review Section component

// Import social media share buttons
import { FacebookShareButton, TwitterShareButton, WhatsappShareButton } from "react-share";
import { FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa";

const ProductPage = () => {
  const { id } = useParams(); // Get product ID from URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch product details from backend
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="loader">Loading...</div>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-page">
      <div className="product-container">
        {/* Product Image */}
        <img src={`http://localhost:5000${product.image}`} alt={product.name} />

        <div className="product-info">
          <h2 className="product-title">{product.name}</h2>
          <p className="product-description">{product.description}</p>
          <h3 className="product-price">${product.price}</h3>

          {/* Buttons */}
          <div className="button-group">
            <button className="buy-button">Buy Now</button>

            {/* Social Media Share Buttons */}
            <div className="share-buttons">
              <FacebookShareButton url={window.location.href} quote={product.name}>
                <FaFacebook className="share-icon facebook" />
              </FacebookShareButton>

              <TwitterShareButton url={window.location.href} title={product.name}>
                <FaTwitter className="share-icon twitter" />
              </TwitterShareButton>

              <WhatsappShareButton url={window.location.href} title={product.name}>
                <FaWhatsapp className="share-icon whatsapp" />
              </WhatsappShareButton>
            </div>
          </div>
        </div>
      </div>

      {/* Review Section */}
      <ReviewSection productId={id} />
    </div>
  );
};

export default ProductPage;
