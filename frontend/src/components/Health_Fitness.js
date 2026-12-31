import React from "react";
import ProductCard from "../ProductCard"; // Import ProductCard

const HealthFitness = () => {
  // Dummy data for Exercise Equipment (10 products)
  const exerciseEquipmentProducts = [
    { id: 1, name: "Treadmill", price: "$599", image: "/images/Treadmill.jpg" },
    { id: 2, name: "Dumbbell Set", price: "$89", image: "/images/Dumbbell Set.jpg" },
    { id: 3, name: "Yoga Mat", price: "$29", image: "/images/Yoga Mat.jpg" },
    { id: 4, name: "Resist. Bands", price: "$19", image: "/images/Resistance Bands.jpg" },
    { id: 5, name: "Exercise Bike", price: "$399", image: "/images/Exercise Bike.jpg" },
    { id: 6, name: "Kettlebell", price: "$49", image: "/images/Kettlebell.jpg" },
    { id: 7, name: "Jump Rope", price: "$9", image: "/images/Jump Rope.jpg" },
    { id: 8, name: "Pull-Up Bar", price: "$39", image: "/images/Pull-Up Bar.jpg" },
    { id: 9, name: "Rowing Machine", price: "$499", image: "/images/Rowing Machine.jpg" },
    { id: 10, name: "Elliptical Trainer", price: "$699", image: "/images/Elliptical Trainer.jpg" },
];

  // Dummy data for Supplements (10 products)
  const supplementsProducts = [
    { id: 11, name: "Protein Powder", price: "$59", image: "/images/Protein Powder.jpg" },
    { id: 12, name: "Creatine", price: "$29", image: "/images/Creatine.jpg" },
    { id: 13, name: "Multivitamins", price: "$19", image: "/images/Multivitamins.jpg" },
    { id: 14, name: "BCAA", price: "$39", image: "/images/BCAA.jpg" },
    { id: 15, name: "Pre-Workout", price: "$49", image: "/images/Pre-Workout.jpg" },
    { id: 16, name: "Fish Oil", price: "$29", image: "/images/Fish Oil.jpg" },
    { id: 17, name: "Glutamine", price: "$19", image: "/images/Glutamine.jpg" },
    { id: 18, name: "Mass Gainer", price: "$69", image: "/images/Mass Gainer.jpg" },
    { id: 19, name: "Collagen Powder", price: "$49", image: "/images/Collagen Powder.jpg" },
    { id: 20, name: "Whey Isolate", price: "$79", image: "/images/Whey Isolate.jpg" },
];

  // Dummy data for Sports Nutrition (10 products)
  const sportsNutritionProducts = [
    { id: 21, name: "Energy Bars", price: "$9", image: "/images/Energy Bars.jpg" },
    { id: 22, name: "Electrolyte Drink", price: "$19", image: "/images/Electrolyte Drink.jpg" },
    { id: 23, name: "Recovery Shake", price: "$29", image: "/images/Recovery Shake.jpg" },
    { id: 24, name: "Protein Bars", price: "$12", image: "/images/Protein Bars.jpg" },
    { id: 25, name: "Carb Gel", price: "$5", image: "/images/Carb Gel.jpg" },
    { id: 26, name: "Amino Acids", price: "$39", image: "/images/Amino Acids.jpg" },
    { id: 27, name: "Energy Gel", price: "$7", image: "/images/Energy Gel.jpg" },
    { id: 28, name: "Hydration Pack", price: "$49", image: "/images/Hydration Pack.jpg" },
    { id: 29, name: "Protein Cookies", price: "$12", image: "/images/Protein Cookies.jpg" },
    { id: 30, name: "Recover Powder", price: "$29", image: "/images/Recovery Powder.jpg" },
];

  // Dummy data for Yoga & Meditation (10 products)
  const yogaMeditationProducts = [
    { id: 31, name: "Yoga Mat", price: "$29", image: "/images/Yoga Mat.jpg" },
    { id: 32, name: "Medita. Cushion", price: "$39", image: "/images/Meditation Cushion.jpg" },
    { id: 33, name: "Yoga Block", price: "$9", image: "/images/Yoga Block.jpg" },
    { id: 34, name: "Yoga Strap", price: "$12", image: "/images/Yoga Strap.jpg" },
    { id: 35, name: "Meditation Timer", price: "$19", image: "/images/Meditation Timer.jpg" },
    { id: 36, name: "Essential Oils", price: "$29", image: "/images/Essential Oils.jpg" },
    { id: 37, name: "Incense Sticks", price: "$9", image: "/images/Incense Sticks.jpg" },
    { id: 38, name: "Yoga Towel", price: "$19", image: "/images/Yoga Towel.jpg" },
    { id: 39, name: "Yoga Bolster", price: "$39", image: "/images/Yoga Bolster.jpg" },
    { id: 40, name: "Medita. Blanket", price: "$29", image: "/images/Meditation Blanket.jpg" },
];
  // Dummy data for Vitamins & Health Products (10 products)
  const vitaminsHealthProducts = [
    { id: 41, name: "Vitamin C", price: "$19", image: "/images/Vitamin C.jpg" },
    { id: 42, name: "Vitamin D", price: "$29", image: "/images/Vitamin D.jpg" },
    { id: 43, name: "Probiotics", price: "$39", image: "/images/Probiotics.jpg" },
    { id: 44, name: "Zinc ", price: "$9", image: "/images/Zinc Supplements.jpg" },
    { id: 45, name: "Ashwagandha", price: "$19", image: "/images/Ashwagandha.jpg" },
    { id: 46, name: "Turmeric ", price: "$29", image: "/images/Turmeric Capsules.jpg" },
    { id: 47, name: "Fish Oil", price: "$39", image: "/images/Fish Oil.jpg" },
    { id: 48, name: "Multivitamin ", price: "$19", image: "/images/Multivitamin Gummies.jpg" },
    { id: 49, name: "Magnesium ", price: "$29", image: "/images/Magnesium Supplements.jpg" },
    { id: 50, name: "Iron Tablets", price: "$19", image: "/images/Iron Tablets.jpg" },
];

  return (
    <div className="categories">
      
      <h1>Health & Fitness</h1> {/* Main Heading */}

      {/* Exercise Equipment Section */}
      <h2>Exercise Equipment</h2> {/* Subheading */}
      <div className="product-grid">
        {exerciseEquipmentProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Supplements Section */}
      <h2>Supplements</h2> {/* Subheading */}
      <div className="product-grid">
        {supplementsProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Sports Nutrition Section */}
      <h2>Sports Nutrition</h2> {/* Subheading */}
      <div className="product-grid">
        {sportsNutritionProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Yoga & Meditation Section */}
      <h2>Yoga & Meditation</h2> {/* Subheading */}
      <div className="product-grid">
        {yogaMeditationProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Vitamins & Health Products Section */}
      <h2>Vitamins & Health Products</h2> {/* Subheading */}
      <div className="product-grid">
        {vitaminsHealthProducts.map((product) => (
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

export default HealthFitness;