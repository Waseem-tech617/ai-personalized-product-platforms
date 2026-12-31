import React from 'react';
import '../styles.css'; // Import your CSS file for styling

const About = () => {
  return (
    <div className="about-us">
      {/* Hero Section */}
      <section className="hero-section">
        <h1>Welcome to Persona.Ai</h1>
        <p>Where Innovation Meets Personalization</p>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>
          At Persona.Ai, our mission is to empower individuals by offering a curated, AI-driven shopping experience that adapts to your preferences, lifestyle, and aspirations. We strive to make shopping not just a transaction, but a journey of discovery and satisfaction.
        </p>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <h2>Our Vision</h2>
        <p>
          To become the world’s most trusted and innovative eCommerce platform, leveraging cutting-edge technology like artificial intelligence, machine learning, and blockchain to deliver unparalleled customer experiences.
        </p>
      </section>

      {/* Who We Are Section */}
      <section className="who-we-are">
        <h2>Who We Are</h2>
        <p>
          Persona.Ai is more than just an eCommerce website – we are a community of innovators, dreamers, and creators. Founded in 2025, our platform combines the power of AI with human-centric design to offer a shopping experience that feels personal, intuitive, and effortless.
        </p>
      </section>

      {/* What Sets Us Apart Section */}
      <section className="unique-features">
        <h2>What Sets Us Apart</h2>
        <ul>
          <li>
            <strong>AI-Powered Personalization:</strong> Our advanced AI algorithms analyze your preferences, browsing history, and purchase behavior to recommend products tailored just for you.
          </li>
          <li>
            <strong>Sustainability at Heart:</strong> We are committed to eco-friendly practices, from sustainable packaging to partnering with brands that prioritize the planet.
          </li>
          <li>
            <strong>Seamless User Experience:</strong> Our website and mobile app are designed with the latest UX/UI trends, ensuring a smooth and enjoyable shopping journey.
          </li>
          <li>
            <strong>Global Marketplace:</strong> Discover products from around the world, handpicked to meet the highest standards of quality and authenticity.
          </li>
          <li>
            <strong>Secure & Transparent:</strong> With blockchain-powered transactions, your data and payments are always secure.
          </li>
        </ul>
      </section>

      {/* Our Values Section */}
      <section className="our-values">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-item">
            <h3>Customer-Centricity</h3>
            <p>You are at the heart of everything we do.</p>
          </div>
          <div className="value-item">
            <h3>Innovation</h3>
            <p>We constantly push boundaries to bring you the latest in technology and trends.</p>
          </div>
          <div className="value-item">
            <h3>Integrity</h3>
            <p>Transparency and honesty guide our actions.</p>
          </div>
          <div className="value-item">
            <h3>Sustainability</h3>
            <p>We care for the planet and future generations.</p>
          </div>
          <div className="value-item">
            <h3>Community</h3>
            <p>We believe in building connections and fostering a sense of belonging.</p>
          </div>
        </div>
      </section>

      {/* Product Range Section */}
      <section className="product-range">
        <h2>Our Product Range</h2>
        <p>
          At Persona.Ai, we offer a wide range of products across categories, including:
        </p>
        <ul>
          <li>Fashion & Apparel</li>
          <li>Electronics</li>
          <li>Home & Furniture</li>
          <li>Beauty & Personal Care</li>
          <li>Health & Fitness</li>
          <li>Food & Beverage</li>
        </ul>
      </section>

      {/* Technology Section */}
      <section className="technology">
        <h2>Our Technology</h2>
        <p>
          In 2025, Persona.Ai is powered by the latest advancements in technology:
        </p>
        <ul>
          <li>
            <strong>AI & Machine Learning:</strong> For personalized recommendations and smarter search.
          </li>
          <li>
            <strong>Augmented Reality (AR):</strong> Try before you buy with our virtual try-on features.
          </li>
          <li>
            <strong>Blockchain:</strong> For secure transactions and transparent supply chains.
          </li>
          <li>
            <strong>Voice Commerce:</strong> Shop hands-free with our voice-activated shopping assistant.
          </li>
        </ul>
      </section>

      {/* Join the Community Section */}
      <section className="join-community">
        <h2>Join the Persona.Ai Community</h2>
        <p>
          We’re more than just a shopping platform – we’re a movement. Join our community of forward-thinking individuals who value innovation, sustainability, and personalization. Follow us on social media, subscribe to our newsletter, and be the first to know about our latest products, trends, and exclusive offers.
        </p>
      </section>

      {/* Contact Us Section */}
      <section className="contact-us">
        <h2>Contact Us</h2>
        <p>
          Have questions or feedback? We’d love to hear from you!
        </p>
        <ul>
          <li>📧 Email: support@persona.ai</li>
          <li>📞 Phone: +1 (800) 123-4567</li>
          <li>📍 Address: 123 Innovation Drive, Tech City, Futureland</li>
        </ul>
      </section>

      {/* Social Media Links */}
      <section className="social-media">
        <h2>Follow Us</h2>
        <div className="social-links">
          <a href="https://www.instagram.com/jambilal892?igsh=MWgzcjlrdWt0MWNodQ==" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/jam.bilal.5055233?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href=" https://x.com/JamBilal127?t=sg9DjoVNESeDGeNb2qb4mg&s=08 " target="_blank" rel="noopener noreferrer">Twitter</a>
          <a href="https://linkedin.com/company/Persona.Ai" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="closing-statement">
        <h2>Together, Let’s Redefine Shopping.</h2>
        <p>
          At Persona.Ai, we’re not just keeping up with the future – we’re creating it. Welcome to the future of eCommerce. Welcome to Persona.Ai.
        </p>
      </section>
    </div>
  );
};

export default About;