import React from "react";
import ProductCard from "../ProductCard"; // Import ProductCard


const Categories = () => {
  // Dummy data for Men's Clothing products
  const mensClothingProducts = [
    { id: 1, name: "Men's T-Shirt", price: "$29.99", image: "/images/Men's T-Shirt.avif", discount: "20% off",
      specialDiscount: "Limited Time Offer" },
    { id: 2, name: "Men's Jeans", price: "$49.99", image: "/images/Men's Jeans.avif" },
    { id: 3, name: "Men's Shoes", price: "$59.99", image: "/images/Men's Shoes.avif" },
    { id: 4, name: "Men's Watch", price: "$39.99", image: "/images/Men's Watch.avif" },
    { id: 5, name: "Men's Jacket", price: "$79.99", image: "/images/Men's Jacket.avif" },
    { id: 6, name: "Men's Hoodie", price: "$44.99", image: "/images/Men's Hoodie.avif" },
    { id: 7, name: "Men's Sneakers", price: "$69.99", image: "/images/Men's Sneakers.avif" },
    { id: 8, name: "Men's Belt", price: "$19.99", image: "/images/Men's Belt.avif" },
    { id: 9, name: "Men's Shorts", price: "$34.99", image: "/images/Men's Shorts.avif" },
    { id: 10, name: "Sunglasses", price: "$24.99", image: "/images/Men's Sunglasses.avif" },
  ];

  // Dummy data for Women's Clothing products
  const womensClothingProducts = [
    { id: 11, name: "Women's Dress", price: "$49.99", image: "/images/Women's Dress.avif" },
    { id: 12, name: "Women's Jeans", price: "$59.99", image: "/images/Women's Jeans.avif" },
    { id: 13, name: "Women's Blouse", price: "$39.99", image: "/images/Women's Blouse.avif"},
    { id: 14, name: "Women's Skirt", price: "$29.99", image: "/images/Women's Skirt.avif" },
    { id: 15, name: "Women's Jacket", price: "$89.99", image: "/images/Women's Jacket.avif"},
    { id: 16, name: "Women's Bag", price: "$79.99", image: "/images/Women's Bag.avif" },
    { id: 17, name: "Women's Shoes", price: "$69.99", image: "/images/Women's Shoes.avif" },
    { id: 18, name: "Women's Watch", price: "$59.99", image: "/images/Women's Watch.avif" },
    { id: 19, name: "Women's Hoodie", price: "$54.99", image: "/images/Women's Hoodie.avif" }, 
    { id: 20, name: "Sunglasses", price: "$34.99", image: "/images/Women's Sunglasses.avif" },
  ];

  // Dummy data for Shoes
  const shoesProducts = [
    { id: 21, name: "Running Shoes", price: "$69.99", image: "/images/Running Shoes.avif" },
    { id: 22, name: "Casual Shoes", price: "$49.99", image: "/images/Casual Shoes.avif" },
    { id: 23, name: "Formal Shoes", price: "$79.99", image: "/images/Formal Shoes.avif" },
    { id: 24, name: "Sneakers", price: "$59.99", image: "/images/Sneakers.avif" },
    { id: 25, name: "Sandals", price: "$39.99", image: "/images/Sandals.avif" },
    { id: 26, name: "Boots", price: "$89.99", image: "/images/Boots.avif"},
    { id: 27, name: "Slip-Ons", price: "$49.99", image: "/images/Slip-Ons.avif" },
    { id: 28, name: "Loafers", price: "$59.99", image: "/images/Loafers.avif" },
    { id: 29, name: "Hiking Shoes", price: "$99.99", image: "/images/Hiking Shoes.avif" },
    { id: 30, name: "Athletic Shoes", price: "$74.99", image: "/images/Athletic Shoes.avif" },
  ];

  // Dummy data for Accessories
  const accessoriesProducts = [
    { id: 31, name: "Sunglasses", price: "$29.99", image: "/images/Sunglasses.avif" },
    { id: 32, name: "Watches", price: "$99.99", image: "/images/Watches.avif"},
    { id: 33, name: "Belts", price: "$19.99", image: "/images/Belts.avif" },
    { id: 34, name: "Hats", price: "$24.99", image: "/images/Hats.avif" },
    { id: 35, name: "Scarves", price: "$14.99", image: "/images/Scarves.avif" },
    { id: 36, name: "Wallets", price: "$34.99", image: "/images/Wallets.avif" },
    { id: 37, name: "Jewelry", price: "$49.99", image: "/images/Jewelry.avif" },
    { id: 38, name: "Bags", price: "$79.99", image: "/images/Bags.avif" },
    { id: 39, name: "AirPods", price: "$149.99", image: "/images/AirPods.avif" },
    { id: 40, name: "Necklace", price: "$199.99", image: "/images/necklace.jpg" },
  ];

  // Dummy data for Activewear
  const activewearProducts = [
    { id: 41, name: "Yoga Pants", price: "$39.99", image: "/images/Yoga Pants.avif" },
    { id: 42, name: "Sports Bras", price: "$29.99", image: "/images/Sports Bras.avif"},
    { id: 43, name: "Running Shorts", price: "$34.99", image: "/images/Running Shorts.avif" },
    { id: 44, name: "Gym T-Shirts", price: "$24.99", image: "/images/Gym T-Shirts.avif" },
    { id: 45, name: "Hoodies", price: "$44.99", image: "/images/Hoodies.avif"},
    { id: 46, name: "Trainers", price: "$69.99", image: "/images/Trainers.avif" },
    { id: 47, name: "Water Bottles", price: "$14.99", image: "/images/Water Bottles.avif" },
    { id: 48, name: "Gym Bags", price: "$49.99", image: "/images/Gym Bags.avif" },
    { id: 49, name: "Compr. Sleeves", price: "$19.99", image: "/images/Compression Sleeves.avif" },
    { id: 50, name: "Foam Rollers", price: "$29.99", image: "/images/Foam Rollers.avif" },
  ];
   
  return (
    <div className="categories">
    
      
      {/* Fashion & Apparel Section */}
      <h2>Fashion & Apparel</h2> {/* Subheading */}
      
      {/* Men's Clothing */}
      <h3>Men's Clothing</h3> {/* Sub-subheading */}
      <div className="product-grid">
        {mensClothingProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Women's Clothing */}
      <h3>Women's Clothing</h3> {/* Sub-subheading */}
      <div className="product-grid">
        {womensClothingProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Shoes */}
      <h3>Shoes</h3> {/* Sub-subheading */}
      <div className="product-grid">
        {shoesProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Accessories */}
      <h3>Accessories</h3> {/* Sub-subheading */}
      <div className="product-grid">
        {accessoriesProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Activewear */}
      <h3>Activewear</h3> {/* Sub-subheading */}
      <div className="product-grid">
        {activewearProducts.map((product) => (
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

export default Categories;