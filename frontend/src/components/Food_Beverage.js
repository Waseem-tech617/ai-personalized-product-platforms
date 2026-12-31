import React from "react";
import ProductCard from "../ProductCard"; // Import ProductCard
import "./Home.css";

const FoodBeverage = () => {
  // Dummy data for Snacks (10 products)
  const snacksProducts = [
    { id: 1, name: "Potato Chips", price: "$5.99", image: "/images/Potato Chips.jpg",discount: "20% off",
      specialDiscount: "Limited Time Offer", },
    { id: 2, name: "Chocolate Bars", price: "$4.49", image: "/images/Chocolate Bars.jpg" },
    { id: 3, name: "Popcorn", price: "$6.99", image: "/images/Popcorn.jpg" },
    { id: 4, name: "Trail Mix", price: "$4.49", image: "/images/Trail Mix.jpg" },
    { id: 5, name: "Cookies", price: "$6.99", image: "/images/Cookies.jpg" },
    { id: 6, name: "Granola Bars", price: "$4.49", image: "/images/Granola Bars.jpg" },
    { id: 7, name: "Pretzels", price: "$6.99", image: "/images/Pretzels.jpg" },
    { id: 8, name: "Nuts", price: "$6.99", image: "/images/Nuts.jpg" },
    { id: 9, name: "Crackers", price: "$5.99", image: "/images/Crackers.jpg" },
    { id: 10, name: "Dried Fruits", price: "$7.99", image: "/images/Dried Fruits.jpg" },
];

  // Dummy data for Fresh Produce (10 products)
  const freshProduceProducts = [
    { id: 11, name: "Apples", price: "$6.99", image: "/images/Apples.jpg" },
    { id: 12, name: "Bananas", price: "$6.99", image: "/images/Bananas.jpg" },
    { id: 13, name: "Carrots", price: "$4.49", image: "/images/Carrots.jpg" },
    { id: 14, name: "Tomatoes", price: "$6.99", image: "/images/Tomatoes.jpg" },
    { id: 15, name: "Lettuce", price: "$6.99", image: "/images/Lettuce.jpg" },
    { id: 16, name: "Oranges", price: "$4.49", image: "/images/Oranges.jpg" },
    { id: 17, name: "Broccoli", price: "$6.99", image: "/images/Broccoli.jpg" },
    { id: 18, name: "Cucumbers", price: "$6.99", image: "/images/Cucumbers.jpg" },
    { id: 19, name: "Bell Peppers", price: "$5.99", image: "/images/Bell Peppers.jpg" },
    { id: 20, name: "Spinach", price: "$7.99", image: "/images/Spinach.jpg" },
];

  // Dummy data for Beverages (10 products)
  const beveragesProducts = [
    { id: 21, name: "Soda", price: "$6.99", image: "/images/Soda.jpg" },
    { id: 22, name: "Juice", price: "$6.99", image: "/images/Juice.jpg" },
    { id: 23, name: "Energy Drink", price: "$4.49", image: "/images/Energy Drink.jpg" },
    { id: 24, name: "Tea", price: "$6.99", image: "/images/Tea.jpg" },
    { id: 25, name: "Coffee", price: "$6.99", image: "/images/Coffee.jpg" },
    { id: 26, name: "Water", price: "$4.49", image: "/images/Water.jpg" },
    { id: 27, name: "Smoothie", price: "$6.99", image: "/images/Smoothie.jpg" },
    { id: 28, name: "Milkshake", price: "$6.99", image: "/images/Milkshake.jpg" },
    { id: 29, name: "Iced Tea", price: "$5.99", image: "/images/Iced Tea.jpg" },
    { id: 30, name: "Sparkling Water", price: "$7.99", image: "/images/Sparkling Water.jpg" },
];

  // Dummy data for Gourmet & Specialty Foods (10 products)
  const gourmetProducts = [
    { id: 31, name: "Truffle Oil", price: "$19.99", image: "/images/Truffle Oil.jpg" },
    { id: 32, name: "Artisan Cheese", price: "$14.99", image: "/images/Artisan Cheese.jpg" },
    { id: 33, name: "Olive Oil", price: "$12.49", image: "/images/Olive Oil.jpg" },
    { id: 34, name: "Caviar", price: "$49.99", image: "/images/Caviar.jpg" },
    { id: 35, name: "Saffron", price: "$29.99", image: "/images/Saffron.jpg" },
    { id: 36, name: "Balsamic Vinegar", price: "$9.99", image: "/images/Balsamic Vinegar.jpg" },
    { id: 37, name: "Foie Gras", price: "$39.99", image: "/images/Foie Gras.jpg" },
    { id: 38, name: "Smoked Salmon", price: "$24.99", image: "/images/Smoked Salmon.jpg" },
    { id: 39, name: "Truffle Salt", price: "$14.99", image: "/images/Truffle Salt.jpg" },
    { id: 40, name: "Pâté", price: "$19.99", image: "/images/Pâté.jpg" },
];

  // Dummy data for Organic Foods (10 products)
  const organicProducts = [
    { id: 41, name: "Organic Apples", price: "$6.99", image: "/images/Organic Apples.jpg" },
    { id: 42, name: "Organic Bananas", price: "$6.99", image: "/images/Organic Bananas.jpg" },
    { id: 43, name: "Organic Carrots", price: "$4.49", image: "/images/Organic Carrots.jpg" },
    { id: 44, name: "Org Tomatoes", price: "$6.99", image: "/images/Organic Tomatoes.jpg" },
    { id: 45, name: "Organic Lettuce", price: "$6.99", image: "/images/Organic Lettuce.jpg" },
    { id: 46, name: "Organic Oranges", price: "$4.49", image: "/images/Organic Oranges.jpg" },
    { id: 47, name: "Organic Broccoli", price: "$6.99", image: "/images/Organic Broccoli.jpg" },
    { id: 48, name: "Org Cucumber", price: "$6.99", image: "/images/Organic Cucumbers.jpg" },
    { id: 49, name: "Org Bell Peppers", price: "$5.99", image: "/images/Organic Bell Peppers.jpg" },
    { id: 50, name: "Organic Spinach", price: "$7.99", image: "/images/Organic Spinach.jpg" },
];
  return (
    <div className="categories">
      
      <h1>Food & Beverage</h1> {/* Main Heading */}

      {/* Snacks Section */}
      <h2>Snacks</h2> {/* Subheading */}
      <div className="product-grid">
        {snacksProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Fresh Produce Section */}
      <h2>Fresh Produce</h2> {/* Subheading */}
      <div className="product-grid">
        {freshProduceProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Beverages Section */}
      <h2>Beverages</h2> {/* Subheading */}
      <div className="product-grid">
        {beveragesProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Gourmet & Specialty Foods Section */}
      <h2>Gourmet & Specialty Foods</h2> {/* Subheading */}
      <div className="product-grid">
        {gourmetProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Organic Foods Section */}
      <h2>Organic Foods</h2> {/* Subheading */}
      <div className="product-grid">
        {organicProducts.map((product) => (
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

export default FoodBeverage;