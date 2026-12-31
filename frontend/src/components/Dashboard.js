import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTachometerAlt } from "@fortawesome/free-solid-svg-icons"; // Dashboard icon

const Dashboard = ({ products }) => {
  return (
    <div className="dashboard">
      {/* Dashboard Icon */}
      <div className="dashboard-icon">
        <FontAwesomeIcon icon={faTachometerAlt} size="2x" />
      </div>

      {/* Product Ratings Section */}
      <h1>Product Ratings</h1>
      <div className="ratings-list">
        {products.map((product) => (
          <div key={product.id} className="rating-item">
            <h3>{product.name}</h3>
            <p>Rating: {"⭐".repeat(product.rating)}</p>
          </div>
        ))}
      </div>

      {/* Order Metrics Section */}
      <h1>Welcome to Your Dashboard</h1>
      <div className="metrics">
        <div className="metric-card">
          <h3>Total Orders</h3>
          <p>1,234</p>
          <span>+12%</span>
        </div>
        {/* Add more metric cards as needed */}
      </div>

      {/* Order Tracking Section */}
      <div className="order-tracking">
        <h2>Order Tracking</h2>
        <div className="orders">
          <div className="order-card">
            <h3>Order #12345</h3>
            <p>Status: Shipped</p>
            <p>Estimated Delivery: Oct 25, 2023</p>
          </div>
          {/* Add more order cards as needed */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;