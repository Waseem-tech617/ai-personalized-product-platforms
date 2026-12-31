import React, { useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import { UserContext } from '../UserContext';

const PaymentModal = ({ transactionId, productId, onClose }) => {
  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={onClose}>×</span>
        <h2>Order Placed Successfully!</h2>
        <p>Your order has been received. Thank you!</p>
        <p><strong>Transaction ID:</strong> {transactionId}</p>
        <p><strong>Product ID:</strong> {productId}</p>
      </div>
    </div>
  );
};

const Payment = () => {
  const location = useLocation();
  const { product } = location.state || {};
  const [formData, setFormData] = useState({
    mobile: "",
    gmail: "",
    address: "",
    country: "",
    province: "",
    city: ""
  });
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const [productId, setProductId] = useState("");
  const { user } = useContext(UserContext);

  if (!product) {
    return <div className="no-product">No product selected. Please go back and add a product.</div>;
  }

  const price = product?.price ? parseFloat(product.price.replace("$", "")) : 0;
  const cartItems = [{
    ...product,
    price: price,
    quantity: 1,
  }];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const generateProductId = () => Math.floor(100000 + Math.random() * 900000);
  const generateTransactionId = () => Math.floor(1000000000 + Math.random() * 9000000000);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.mobile || formData.mobile.length !== 11) newErrors.mobile = "Valid mobile number required";
    if (!formData.gmail || !formData.gmail.includes("@")) newErrors.gmail = "Valid Gmail is required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.country) newErrors.country = "Country is required";
    if (!formData.province) newErrors.province = "Province is required";
    if (!formData.city) newErrors.city = "City is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        const loggedInUsername = user?.username;
        if (!loggedInUsername) {
          alert("User not logged in!");
          return;
        }

        const response = await fetch('http://localhost:5000/add_to_cart', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: loggedInUsername,
            product_name: product.name,
            product_price: price,
            product_image: product.image,
            mobile: formData.mobile,
            gmail: formData.gmail,
            address: formData.address,
            country: formData.country,
            province: formData.province,
            city: formData.city,
          }),
        });

        const responseData = await response.json();
        
        if (response.ok) {
          setTransactionId(responseData.order_id || generateTransactionId());
          setProductId(generateProductId());
          setShowModal(true);
          
          // Clear form data after successful submission
          setFormData({
            mobile: "",
            gmail: "",
            address: "",
            country: "",
            province: "",
            city: ""
          });
        } else {
          alert(`Error placing order: ${responseData.error || 'Unknown error'}`);
        }
      } catch (error) {
        console.error('Network error:', error);
        alert('Network error occurred while placing order.');
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="payment-section">
      <h1>Shipping Information</h1>
      
      <div className="payment-container">
        <form onSubmit={handleSubmit} className="payment-form">
          <h2  className="local1">Enter Your Details</h2>
          <label className="local">Mobile Number</label>
          <div className="form-group">
           
            <input 
              name="mobile" 
              value={formData.mobile} 
              onChange={handleChange} 
             
              required 
            />
            {errors.mobile && <span className="error">{errors.mobile}</span>}
          </div>
           <label  className="local">Gmail</label>
          <div className="form-group">
            
            <input 
              name="gmail" 
              value={formData.gmail} 
              onChange={handleChange} 
             
              required 
            />
            {errors.gmail && <span className="error">{errors.gmail}</span>}
          </div>
            <label  className="local">Address</label>
          <div className="form-group">
           
            <input 
              name="address" 
              value={formData.address} 
              onChange={handleChange} 
              required 
            />
            {errors.address && <span className="error">{errors.address}</span>}
          </div>
            <label  className="local">Country</label>
          <div className="form-group">
           
            <input 
              name="country" 
              value={formData.country} 
              onChange={handleChange} 
              required 
            />
            {errors.country && <span className="error">{errors.country}</span>}
          </div>
            <label  className="local">Province</label>
          <div className="form-group">
           
            <input 
              name="province" 
              value={formData.province} 
              onChange={handleChange} 
              required 
            />
            {errors.province && <span className="error">{errors.province}</span>}
          </div>
           <label  className="local">City</label>
          <div className="form-group">
            
            <input 
              name="city" 
              value={formData.city} 
              onChange={handleChange} 
              required 
            />
            {errors.city && <span className="error">{errors.city}</span>}
          </div>

          <button type="submit" className="submit-btn">Place Order</button>
        </form>

        <div className="order-summary">
          <h2  className="local1">Order Summary</h2>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id}>
                <span>{item.name}</span>
                <span>{item.quantity} x ${item.price.toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="totals">
            <p>Subtotal: <span>${subtotal.toFixed(2)}</span></p>
            <p>Delivery Charges: <span>${tax.toFixed(2)}</span></p>
            <p className="total">Total: <span>${total.toFixed(2)}</span></p>
          </div>
        </div>
      </div>

      {showModal && (
        <PaymentModal
          transactionId={transactionId}
          productId={productId}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default Payment;