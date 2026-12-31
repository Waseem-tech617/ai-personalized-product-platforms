import React from "react";
import ProductCard from "../ProductCard"; // Import ProductCard

const HomeFurniture = () => {
  // Dummy data for Living Room (10 products)
  const livingRoomProducts = [
    { id: 1, name: "Sofa Set", price: "$499", image: "/images/sofaset.jpg" },
    { id: 2, name: "Coffee Table", price: "$199", image: "/images/Coffee Table.jpg" },
    { id: 3, name: "TV Stand", price: "$299", image: "/images/TV Stand.jpg" },
    { id: 4, name: "Recliner Chair", price: "$399", image: "/images/Recliner Chair.jpg" },
    { id: 5, name: "Bookshelf", price: "$149", image: "/images/Bookshelf.jpg" },
    { id: 6, name: "Rug", price: "$99", image: "/images/Rug.jpg" },
    { id: 7, name: "Lamp", price: "$49", image: "/images/Lamp.jpg" },
    { id: 8, name: "Curtains", price: "$79", image: "/images/Curtains.jpg" },
    { id: 9, name: "Wall Art", price: "$59", image: "/images/Wall Art.jpg" },
    { id: 10, name: "Plant Pots", price: "$39", image: "/images/Plant Pots.jpg" },
];

  // Dummy data for Bedroom (10 products)
  const bedroomProducts = [
    { id: 11, name: "Queen Bed", price: "$699", image: "/images/Queen Bed.jpg" },
    { id: 12, name: "Wardrobe", price: "$499", image: "/images/Wardrobe.jpg" },
    { id: 13, name: "Nightstand", price: "$99", image: "/images/Nightstand.jpg" },
    { id: 14, name: "Dressing Table", price: "$199", image: "/images/Dressing Table.jpg" },
    { id: 15, name: "Mattress", price: "$299", image: "/images/Mattress.jpg" },
    { id: 16, name: "Bed Sheets", price: "$49", image: "/images/Bed Sheets.jpg" },
    { id: 17, name: "Pillows", price: "$29", image: "/images/Pillows.jpg" },
    { id: 18, name: "Blanket", price: "$59", image: "/images/Blanket.jpg" },
    { id: 19, name: "Mirror", price: "$89", image: "/images/Mirror.jpg" },
    { id: 20, name: "Closet Organizer", price: "$79", image: "/images/Closet Organizer.jpg" },
];

  // Dummy data for Kitchen & Dining (10 products)
  const kitchenDiningProducts = [
    { id: 21, name: "Dining Table", price: "$399", image: "/images/Dining Table.jpg" },
    { id: 22, name: "Dining Chairs", price: "$199", image: "/images/Dining Chairs.jpg" },
    { id: 23, name: "Kitchen Cabinet", price: "$499", image: "/images/Kitchen Cabinet.jpg" },
    { id: 24, name: "Cookware Set", price: "$149", image: "/images/Cookware Set.jpg" },
    { id: 25, name: "Cutlery Set", price: "$79", image: "/images/Cutlery Set.jpg" },
    { id: 26, name: "Dinnerware Set", price: "$99", image: "/images/Dinnerware Set.jpg" },
    { id: 27, name: "Blender", price: "$49", image: "/images/Blender.jpg" },
    { id: 28, name: "Microwave", price: "$199", image: "/images/Microwave.jpg" },
    { id: 29, name: "Toaster", price: "$39", image: "/images/Toaster.jpg" },
    { id: 30, name: "Coffee Maker", price: "$89", image: "/images/Coffee Maker.jpg" },
];

  // Dummy data for Home Decor (10 products)
  const homeDecorProducts = [
    { id: 31, name: "Abstract Painting", price: "$49", image: "/images/Abstract Painting.jpg" }, // Replaced "Wall Art"
    { id: 32, name: "Vase", price: "$29", image: "/images/Vase.jpg" },
    { id: 33, name: "Candles", price: "$19", image: "/images/Candles.jpg" },
    { id: 34, name: "Decorative Mirror", price: "$99", image: "/images/Decorative Mirror.jpg" }, // Replaced "Mirror"
    { id: 35, name: "Photo Frames", price: "$39", image: "/images/Photo Frames.jpg" },
    { id: 36, name: "Clocks", price: "$49", image: "/images/Clocks.jpg" },
    { id: 37, name: "Plant Pots", price: "$29", image: "/images/Plant Pots.jpg" },
    { id: 38, name: "Decorate Lights", price: "$59", image: "/images/Decorative Lights.jpg" },
    { id: 39, name: "Throw Pillow", price: "$79", image: "/images/Throw Pillow.jpg" },
    { id: 40, name: "Wall Shelf", price: "$69", image: "/images/Wall Shelf.jpg" },
];

  // Dummy data for Office Furniture (10 products)
  const officeFurnitureProducts = [
    { id: 41, name: "Office Desk", price: "$299", image: "/images/Office Desk.jpg" },
    { id: 42, name: "Office Chair", price: "$199", image: "/images/Office Chair.jpg" },
    { id: 43, name: "Bookshelf", price: "$149", image: "/images/Bookshelf.jpg" },
    { id: 44, name: "Filing Cabinet", price: "$99", image: "/images/Filing Cabinet.jpg" },
    { id: 45, name: "Desk Lamp", price: "$49", image: "/images/Desk Lamp.jpg" },
    { id: 46, name: "Monitor Stand", price: "$29", image: "/images/Monitor Stand.jpg" },
    { id: 47, name: "Whiteboard", price: "$59", image: "/images/Whiteboard.jpg" },
    { id: 48, name: "Printer Stand", price: "$79", image: "/images/Printer Stand.jpg" },
    { id: 49, name: "Office Sofa", price: "$399", image: "/images/Office Sofa.jpg" },
    { id: 50, name: "Conference Table", price: "$499", image: "/images/Conference Table.jpg" },
];

  return (
    <div className="categories">
      
      <h1>Home & Furniture</h1> {/* Main Heading */}

      {/* Living Room Section */}
      <h2>Living Room</h2> {/* Subheading */}
      <div className="product-grid">
        {livingRoomProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Bedroom Section */}
      <h2>Bedroom</h2> {/* Subheading */}
      <div className="product-grid">
        {bedroomProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Kitchen & Dining Section */}
      <h2>Kitchen & Dining</h2> {/* Subheading */}
      <div className="product-grid">
        {kitchenDiningProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Home Decor Section */}
      <h2>Home Decor</h2> {/* Subheading */}
      <div className="product-grid">
        {homeDecorProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Office Furniture Section */}
      <h2>Office Furniture</h2> {/* Subheading */}
      <div className="product-grid">
        {officeFurnitureProducts.map((product) => (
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

export default HomeFurniture;