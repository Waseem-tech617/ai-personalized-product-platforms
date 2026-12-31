


import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [messageSent, setMessageSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    // Clear error when user starts typing again
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all fields.');
      setIsSubmitting(false);
      return;
    }

    // Basic email validation
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address.');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/send_feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // Check if the response is successful (status 200-299)
      const result = await response.json();

      if (response.ok) {
        setMessageSent(true);
        setFormData({ name: '', email: '', message: '' });
        console.log('Feedback submitted:', result);
      } else {
        setError(result.error || `An error occurred: ${response.statusText}`);
        console.error('Feedback submission failed:', result);
      }
    } catch (err) {
      // Improved error handling for fetch failure or network issues
      console.error('Network error or backend issue:', err);
      if (err.message.includes('NetworkError')) {
        setError('Network error: Unable to reach the server. Please check your internet connection.');
      } else {
        setError('Failed to send message. Please try again later.');
      }
    } finally {
      setIsSubmitting(false); // Re-enable the button after submission
    }
  };

  const closeSuccessMessage = () => {
    setMessageSent(false);
  };

  return (
    <div className='contact1'>
      <div className="contact">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          disabled={isSubmitting}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={isSubmitting}
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
          disabled={isSubmitting}
        ></textarea>

        {/* Display Error Message */}
        {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>

      {/* Success message */}
      {messageSent && (
        <div className="success-modal-overlay">
          <div className="success-modal">
            <h3>Feedback Received!</h3>
            <p>Thank you for contacting us. Your message has been successfully submitted.</p>
            <button onClick={closeSuccessMessage}>Close</button>
          </div>
        </div>
      )}

      {/* WhatsApp link */}
     <section className="social-contact-section"> {/* Optional: new class for the section if needed */}
  <div className="social-links"> {/* <<< CHANGED CLASS NAME HERE */}
    <a href="https://www.instagram.com/jambilal892?igsh=MWgzcjlrdWt0MWNodQ==" target="_blank" rel="noopener noreferrer">Instagram</a>
    <a href="https://www.facebook.com/jam.bilal.5055233?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer">Facebook</a>
    <a href=" https://x.com/JamBilal127?t=sg9DjoVNESeDGeNb2qb4mg&s=08 " target="_blank" rel="noopener noreferrer">Twitter</a>
    <a href="https://wa.me/923094296052" target="_blank" rel="noopener noreferrer">Whatsapp</a>
  </div>
</section>
      
    </div>
    </div>
  );
};

export default Contact;




