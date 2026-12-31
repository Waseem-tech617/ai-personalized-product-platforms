import React from 'react';
import '../styles.css'; // Import the CSS file for styling

const About = () => {
  // Team members data
  const teamMembers = [
    {
      id: 1,
      name: "Tauqeer Sadiq",
      image: "/images/Engr-Tauqeer.png", // Replace with actual image URL
      role: "Senior Software Engineer",
    },
    {
      id: 2,
      name: "Jam Bilal",
      image: "/images/JamBilal.jpg", // Replace with actual image URL
      role: "Senior Software Engineer",
    },
    // {
    //   id: 1,
    //   name: "Abdul Sattar",
    //   image: "/images/sattar.jpg", // Replace with actual image URL
    //   role: "Information Technology",
    // },
    // {
    //   id: 2,
    //   name: "Farhan Ahmad ",
    //   image: "/images/frhan.jpg", // Replace with actual image URL
    //   role: "Information Technology",
    // },
    
  ];

  return (
   <div className='about1'>
     <div className="about">
      {/* Hero Section */}
      <section className="hero-section">
        <h1>About Us</h1>
        <p>Welcome to the future of online shopping with Persona.Ai</p>
      </section>

      {/* About Posts */}
      <div className="about-posts">
        <div className="about-post">
          <h2>Welcome to Our World of Online Shopping</h2>
          <p>
            At our platform, we are dedicated to providing you with the best online shopping experience. 
            From trendy fashion to cutting-edge electronics, we bring you a curated selection of products 
            that cater to your lifestyle. Our mission is to make shopping seamless, secure, and enjoyable.
          </p>
          <button className="btn-primary">Learn More</button>
        </div>

        <div className="about-post">
          <h2>Why Choose Us?</h2>
          <p>
            We prioritize quality, affordability, and customer satisfaction. With fast shipping, easy returns, 
            and 24/7 customer support, we ensure that your shopping journey is hassle-free. Join our community 
            of happy shoppers today!
          </p>
          <button className="btn-primary">Discover More</button>
        </div>

        <div className="about-post">
          <h2>Our Commitment to Sustainability</h2>
          <p>
            We believe in responsible shopping. That's why we partner with eco-friendly brands and promote 
            sustainable practices. Together, we can make a positive impact on the environment while enjoying 
            the products we love.
          </p>
          <button className="btn-primary">Read Our Story</button>
        </div>
        <div className="about-post">
          <h2>Our Commitment to Sustainability</h2>
          <p>
            We believe in responsible shopping. That's why we partner with eco-friendly brands and promote 
            sustainable practices. Together, we can make a positive impact on the environment while enjoying 
            the products we love.
          </p>
          <button className="btn-primary">Read Our Story</button>
        </div>
      </div>

      {/* Team Members Section */}
      <div className="team-section">
        <h2>Our Team</h2>
        <div className="team-members">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-member">
              <img 
                src={member.image} 
                alt={member.name} 
                className="team-member-image" 
                loading="lazy" // Lazy load images for better performance
              />
              <h3 className="team-member-name">{member.name}</h3>
              <p className="team-member-role">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
   </div>
  );
};

export default About;