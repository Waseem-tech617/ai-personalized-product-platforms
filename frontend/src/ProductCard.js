import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import StarRating from "./components/StarRating"; // Correct path for StarRating
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

const ProductCard = ({
  image,
  name,
  price,
  rating,
  onRatingChange,
  discount,
  specialDiscount,
}) => {
  const [isWhitelisted, setIsWhitelisted] = useState(false);
  const navigate = useNavigate();

  // Calculate discounted price (20% off)
  const calculateDiscountedPrice = (originalPrice) => {
    const priceNumber = parseFloat(originalPrice.replace("$", "")); // Remove "$" and convert to number
    const discountedPrice = priceNumber * 0.8; // Apply 20% discount
    return `$${discountedPrice.toFixed(2)}`; // Format back to string with "$"
  };

  // Handle Add to Cart
  const handleAddToCart = () => {
    const discountedPrice = calculateDiscountedPrice(price); // Calculate discounted price
    navigate("/payment", {
      state: {
        product: { name, price: discountedPrice, image }, // Pass discounted price
      },
    });
  };

  // Handle Whitelist (Favorites)
  const handleWhitelist = () => {
    setIsWhitelisted(!isWhitelisted);

    // Generate a unique ID for the product
    const productId = Math.random().toString(36).substr(2, 9); // Random unique ID

    // Send product details to whitelist
    const product = { id: productId, image, name, price, rating, quantity: 1 }; // Default quantity is 1
    const whitelist = JSON.parse(localStorage.getItem("whitelist")) || [];

    // Check if product already exists in whitelist
    const existingProductIndex = whitelist.findIndex((item) => item.name === name);

    if (existingProductIndex !== -1) {
      // If product exists, increment its quantity
      whitelist[existingProductIndex].quantity += 1;
    } else {
      // If product does not exist, add it to whitelist
      whitelist.push(product);
    }

    // Save updated whitelist to localStorage
    localStorage.setItem("whitelist", JSON.stringify(whitelist));

    alert(
      isWhitelisted ? `${name} removed from favorites!` : `${name} added to favorites!`
    );
  };

  // Handle rating change
  const handleRatingChange = (newRating) => {
    // Update the rating in localStorage whitelist
    const whitelist = JSON.parse(localStorage.getItem("whitelist")) || [];
    const updatedWhitelist = whitelist.map((item) =>
      item.name === name ? { ...item, rating: newRating } : item
    );
    localStorage.setItem("whitelist", JSON.stringify(updatedWhitelist));

    // Call the parent component's onRatingChange handler
    onRatingChange(newRating);
  };

  return (
    <div className="product-card">
      {/* Discount Badge */}
      {discount && <span className="discount-badge">{discount}</span>}

      {/* Special Discount Button */}
      {specialDiscount && (
        <span className="special-discount">{specialDiscount}</span>
      )}

      {/* Product Image */}
      <img src={image} alt={name} />

      {/* Product Name */}
      <h3>{name}</h3>

      {/* Product Price */}
      <p className="price">
        Price: <span className="original-price">{price}</span>{" "}
        <span className="discounted-price">
          {calculateDiscountedPrice(price)}
        </span>
      </p>

      {/* Star Rating */}
      <StarRating initialRating={rating} onRatingChange={handleRatingChange} />

      {/* Actions (Add to Cart and Whitelist) */}
      <div className="actions">
        <button onClick={handleAddToCart} >Add to Cart</button>
        <button
          className={`whitelist-btn Rs{isWhitelisted ? "active" : ""}`}
          onClick={handleWhitelist}
          aria-label={isWhitelisted ? "Remove from favorites" : "Add to favorites"}
        >
          <FontAwesomeIcon icon={faHeart} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;