import React from "react";
import ProductCard from "../ProductCard"; // Import ProductCard

const BeautyPersonalCare = () => {
  // Dummy data for Skin Care (10 products)
  const skinCareProducts = [
    { id: 1, name: "Moisturizer", price: "$29.99", image: "/images/Moisturizer.jpg" },
    { id: 2, name: "Face Wash", price: "$39.99", image: "/images/Face Wash.jpg" },
    { id: 3, name: "Sunscreen", price: "$19.99", image: "/images/Sunscreen.jpg" },
    { id: 4, name: "Serum", price: "$49.99", image: "/images/Serum.jpg" },
    { id: 5, name: "Night Cream", price: "$49.99", image: "/images/Night Cream.jpg" },
    { id: 6, name: "Face Mask", price: "$49.99", image: "/images/Face Mask.jpg" },
    { id: 7, name: "Toner", price: "$49.99", image: "/images/Toner.jpg" },
    { id: 8, name: "Eye Cream", price: "$49.99", image: "/images/Eye Cream.jpg" },
    { id: 9, name: "Exfoliator", price: "$29.99", image: "/images/Exfoliator.jpg" },
    { id: 10, name: "Cleansing Oil", price: "$39.99", image: "/images/Cleansing Oil.jpg" },
];

  // Dummy data for Hair Care (10 products)
  const hairCareProducts = [
    { id: 11, name: "Shampoo", price: "$24.99", image: "/images/Shampoo.jpg" },
    { id: 12, name: "Conditioner", price: "$24.99", image: "/images/Conditioner.jpg" },
    { id: 13, name: "Hair Mask", price: "$24.99", image: "/images/Hair Mask.jpg" },
    { id: 14, name: "Hair Oil", price: "$24.99", image: "/images/Hair Oil.jpg" },
    { id: 15, name: "Hair Serum", price: "$24.99", image: "/images/Hair Serum.jpg" },
    { id: 16, name: "Hair Spray", price: "$24.99", image: "/images/Hair Spray.jpg" },
    { id: 17, name: "Hair Gel", price: "$24.99", image: "/images/Hair Gel.jpg" },
    { id: 18, name: "Hair Dye", price: "$24.99", image: "/images/Hair Dye.jpg" },
    { id: 19, name: "Scalp Scrub", price: "$24.99", image: "/images/Scalp Scrub.jpg" },
    { id: 20, name: "Heat Protectant", price: "$24.99", image: "/images/Heat Protectant.jpg" },
];

  // Dummy data for Makeup (10 products)
  const makeupProducts = [
    { id: 21, name: "Foundation", price: "$19.99", image: "/images/Foundation.jpg" },
    { id: 22, name: "Lipstick", price: "$19.99", image: "/images/Lipstick.jpg" },
    { id: 23, name: "Mascara", price: "$19.99", image: "/images/Mascara.jpg" },
    { id: 24, name: "Eyeshadow ", price: "$19.99", image: "/images/Eyeshadow Palette.jpg" },
    { id: 25, name: "Blush", price: "$19.99", image: "/images/Blush.jpg" },
    { id: 26, name: "Concealer", price: "$19.99", image: "/images/Concealer.jpg" },
    { id: 27, name: "Highlighter", price: "$19.99", image: "/images/Highlighter.jpg" },
    { id: 28, name: "Setting Spray", price: "$19.99", image: "/images/Setting Spray.jpg" },
    { id: 29, name: "Eyebrow Pencil", price: "$19.99", image: "/images/Eyebrow Pencil.jpg" },
    { id: 30, name: "Eyeliner", price: "$19.99", image: "/images/Eyeliner.jpg" },
];
  // Dummy data for Fragrances (10 products)
  const fragrancesProducts = [
    { id: 31, name: "Perfume", price: "$59.99", image: "/images/Perfume.jpg" },
    { id: 32, name: "Cologne", price: "$59.99", image: "/images/Cologne.jpg" },
    { id: 33, name: "Body Mist", price: "$59.99", image: "/images/Body Mist.jpg" },
    { id: 34, name: "Roll-On Perfume", price: "$59.99", image: "/images/Roll-On Perfume.jpg" },
    { id: 35, name: "Scented Candle", price: "$59.99", image: "/images/Scented Candle.jpg" },
    { id: 36, name: "Room Spray", price: "$59.99", image: "/images/Room Spray.jpg" },
    { id: 37, name: "Essential Oil", price: "$59.99", image: "/images/Essential Oil.jpg" },
    { id: 38, name: "Perfume Oil", price: "$59.99", image: "/images/Perfume Oil.jpg" },
    { id: 39, name: "Solid Perfume", price: "$59.99", image: "/images/Solid Perfume.jpg" },
    { id: 40, name: "Aftershave", price: "$59.99", image: "/images/Aftershave.jpg" },
];

  // Dummy data for Men’s Grooming (10 products)
  const mensGroomingProducts = [
    { id: 41, name: "Beard Oil", price: "$19.99", image: "/images/Beard Oil.jpg" },
    { id: 42, name: "Shaving Cream", price: "$14.99", image: "/images/Shaving Cream.jpg" },
    { id: 43, name: "Aftershave Balm", price: "$22.99", image: "/images/Aftershave Balm.jpg" },
    { id: 44, name: "Face Scrub", price: "$17.99", image: "/images/Face Scrub.jpg" },
    { id: 45, name: "Hair Wax", price: "$12.99", image: "/images/Hair Wax.jpg" },
    { id: 46, name: "Beard Comb", price: "$9.99", image: "/images/Beard Comb.jpg" },
    { id: 47, name: "Trimmer", price: "$49.99", image: "/images/Trimmer.jpg" },
    { id: 48, name: "Deodorant", price: "$10.99", image: "/images/Deodorant.jpg" }, // Replaced "Face Wash"
    { id: 49, name: "Razor", price: "$02.99", image: "/images/Razor.jpg" }, // Replaced "Moisturizer"
    { id: 50, name: "Styling Cream", price: "$16.99", image: "/images/Styling Cream.jpg" }, // Replaced "Hair Gel"
];
  return (
    <div className="categories">
      
      <h1>Beauty & Personal Care</h1> {/* Main Heading */}

      {/* Skin Care Section */}
      <h2>Skin Care</h2> {/* Subheading */}
      <div className="product-grid">
        {skinCareProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Hair Care Section */}
      <h2>Hair Care</h2> {/* Subheading */}
      <div className="product-grid">
        {hairCareProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Makeup Section */}
      <h2>Makeup</h2> {/* Subheading */}
      <div className="product-grid">
        {makeupProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Fragrances Section */}
      <h2>Fragrances</h2> {/* Subheading */}
      <div className="product-grid">
        {fragrancesProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Men’s Grooming Section */}
      <h2>Men’s Grooming</h2> {/* Subheading */}
      <div className="product-grid">
        {mensGroomingProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
};

export default BeautyPersonalCare;