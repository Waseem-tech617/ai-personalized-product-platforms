import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import ProductCard from "../ProductCard";
import "./Home.css";



const Home = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Sports Shoes",
      price: "$49.99",
      image: "/images/shoes.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 2,
      name: "Headphones",
      price: "$32.32",
      image: "/images/Headphones.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 3,
      name: "Cosmetics",
      price: "$9.99",
      image: "/images/Cosmetics.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 4,
      name: "Hd Camera",
      price: "$19.99",
      image: "/images/HD Camera.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 5,
      name: "LapTop",
      price: "$9.99",
      image: "/images/laptop.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 6,
      name: "Soofas",
      price: "$19.99",
      image: "/images/Soofas.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 7,
      name: "bicycle",
      price: "$9.99",
      image: "/images/bicycle.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 8,
      name: "cosmetics and body care",
      price: "$19.99",
      image: "/images/cosmetics and body care.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 9,
      name: "food and beverage",
      price: "$19.99",
      image: "/images/food and beverage.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 10,
      name: "furniture and decor",
      price: "$19.99",
      image: "/images/furniture and decor.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 11,
      name: "health and wellness",
      price: "$19.99",
      image: "/images/health and wellness.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 12,
      name: "household items",
      price: "$19.99",
      image: "/images/household items.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",

    },
    {
      id: 13,
      name: "media",
      price: "$19.99",
      image: "/images/media.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 14,
      name: "pet care",
      price: "$19.99",
      image: "/images/pet care.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 15,
      name: "office equipment",
      price: "$19.99",
      image: "/images/office equipment.avif",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    {
      id: 16,
      name: "125 Bike",
      price: "$1000",
      image: "/images/bike125.jpg",
      rating: 0, // Initial rating
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
    // Add more products
  ]);

  const [ads, setAds] = useState([
    // {
    //   id: 1,
    //   type: "image",
    //   src: "/images/office equipment.avif",
    //   link: "#",
    //   discount: "20% off",
    //   specialDiscount: "Limited Time Offer",
    // },
   
    {
      id: 2,
      type: "video",
      src: "/v.mp4",
      link: "#",
      discount: "20% off",
      specialDiscount: "Limited Time Offer",
    },
  ]);

  const handleRatingChange = (productId, newRating) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === productId ? { ...product, rating: newRating } : product
      )
    );
  };

  const adCarouselSettings = {
    dots: ads.length > 1,
    infinite: ads.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: ads.length > 1,
    autoplaySpeed: 5000,
  };

  return (
    <div className="home">
      <h1>Welcome to PersonaCartAI</h1>

      {/* Ad Carousel */}
      <div className="ad-carousel">
        {ads.length > 0 ? (
          <Slider {...adCarouselSettings}>
            {ads.map((ad) => (
              <div key={ad.id} className="carousel-slide">
                <a href={ad.link} className="ad-link">
                  {ad.type === "image" ? (
                    <img
                      src={ad.src}
                      alt={`Ad ${ad.id}`}
                      className="ad-media"
                    />
                  ) : (
                    <video
                      className="ad-media"
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls={false}
                    >
                      <source src={ad.src} type="video/mp4" />
                      Your browser does not support videos.
                    </video>
                  )}
                  <div className="ad-badge">
                    {/* <span className="discount">{ad.discount}</span>
                    <span className="special">{ad.specialDiscount}</span> */}
                  </div>
                </a>
              </div>
            ))}
          </Slider>
        ) : (
          <p>No ads available</p>
        )}
      </div>
      {/* All Products Section */}
      <div className="product-container">
        {products.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ProductCard
              image={product.image}
              name={product.name}
              price={product.price}
              rating={product.rating}
              onRatingChange={(newRating) =>
                handleRatingChange(product.id, newRating)
              }
              discount={product.discount}
              specialDiscount={product.specialDiscount}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;