import React from "react";
import ProductCard from "../ProductCard"; // Import ProductCard

const Electronics = () => {
  // Dummy data for Smartphones & Tablets
  const smartphonesTablets = [
    { id: 1, name: "iPhone 14", price: "$999", image: "/images/iphone14.jpg" },
    { id: 2, name: "Galaxy S22", price: "$899", image: "/images/galaxyS22.jpg" },
    { id: 3, name: "iPad Pro", price: "$1099", image: "/images/ipadPro.jpg" },
    { id: 4, name: "Google Pixel 7", price: "$799", image: "/images/pixel7.jpg" },
    { id: 5, name: "OnePlus 10T", price: "$699", image: "/images/oneplus10t.jpg" },
    { id: 6, name: "Xiaomi Mi Pad 5", price: "$499", image: "/images/mipad5.jpg" },
    { id: 7, name: "Oppo Find X5", price: "$899", image: "/images/oppoFindX5.jpg" },
    { id: 8, name: "Realme GT Neo 3", price: "$599", image: "/images/realmeGTNeo3.jpg" },
    { id: 9, name: "Oppo Reno 11f", price: "$899", image: "/images/oppo11f.jpg" },
    { id: 10, name: "Infinix Hot 11", price: "$599", image: "/images/infinixhot11.jpg" },
  ];

  // Dummy data for Laptops & Computers
  const laptopsComputers = [
    { id: 11, name: "HP  Spectre x360 Laptop", price: "$1299", image: "/images/hpSpectre.jpg" },
    { id: 12, name: "Lenovo ThinkPad X1", price: "$1599", image: "/images/thinkpadX1.jpg" },
    { id: 13, name: "Asus ROG Zephyrus", price: "$1799", image: "/images/asusROG.jpg" },
    { id: 14, name: "Microsoft Surface Laptop", price: "$1399", image: "/images/surfaceLaptop.jpg" },
    { id: 15, name: "Acer Swift 3 Laptop", price: "$899", image: "/images/acerSwift3.jpg" },
    { id: 16, name: "Razer Blade 15", price: "$2499", image: "/images/razerBlade15.jpg" },
    { id: 17, name: "MacBook Pro", price: "$1999", image: "/images/macbookPro.jpg" },
    { id: 18, name: "Dell XPS 13", price: "$1499", image: "/images/dellXPS13.jpg" },
    { id: 19, name: "HP ProBook", price: "$1999", image: "/images/hplaptop.jpg" },
    { id: 20, name: "Dell i5 ", price: "$1499", image: "/images/delli5.jpg" },
    
  ];

  // Dummy data for Wearables
  const wearables = [
    { id: 21, name: "Apple Watch Series 8", price: "$399", image: "/images/appleWatch8.jpg" },
    { id: 22, name: "Samsung Galaxy Watch 5", price: "$349", image: "/images/galaxyWatch5.jpg" },
    { id: 23, name: "Fitbit Charge Watch 5", price: "$179", image: "/images/fitbitCharge5.jpg" },
    { id: 24, name: "Garmin Venu Watch 2", price: "$399", image: "/images/garminVenu2.jpg" },
    { id: 25, name: "Xiaomi Mi Band  Watch 7", price: "$99", image: "/images/miBand7.jpg" },
    { id: 26, name: "Amazfit GTR Watch 4", price: "$199", image: "/images/fitGTR4.jpg" },
    { id: 27, name: "Huawei Watch GT 3", price: "$299", image: "/images/huaweiWatchGT3.jpg" },
    { id: 28, name: "Fossil Gen Watch 6", price: "$299", image: "/images/fossilGen6.jpg" },
    { id: 29, name: "Withings ScanWatch", price: "$299", image: "/images/withingsScanWatch.jpg" },
    { id: 30, name: "Polar Grit Watch X Pro", price: "$429", image: "/images/polarGritXPro.jpg" },
];
  // Dummy data for Gaming Accessories
  const gamingAccessories = [
    { id: 31, name: "Logitech G Wireless Pro X", price: "$149", image: "/images/logitechGProX.jpg" },
    { id: 32, name: "Razer BlackWidow V3", price: "$129", image: "/images/razerBlackWidow.jpg" },
    { id: 33, name: "SteelSeries Arctis 7", price: "$199", image: "/images/arctis7.jpg" },
    { id: 34, name: "Xbox Wireless Controller", price: "$59", image: "/images/xboxController.jpg" },
    { id: 35, name: "PlayStation DualSense", price: "$69", image: "/images/dualsense.jpg" },
    { id: 36, name: "Nintendo Switch Pro", price: "$69", image: "/images/switchPro.jpg" },
    { id: 37, name: "Corsair K95 RGB Pro", price: "$199", image: "/images/corsairK95.jpg" },
    { id: 38, name: "HyperX Cloud II Pro", price: "$99", image: "/images/hyperxCloudII.jpg" },
    { id: 39, name: "Asus ROG Chakram", price: "$149", image: "/images/asusROGChakram.jpg" },
    { id: 40, name: "Thrustmaster T300RS", price: "$399", image: "/images/thrustmasterT300RS.jpg" },
];

  // Dummy data for Headphones & Earbuds
  const headphonesEarbuds = [
    { id: 41, name: "Apple AirPods Pro ", price: "$249", image: "/images/airpodsPro.jpg" },
    { id: 42, name: "Sony WH-1000XM5", price: "$399", image: "/images/sonyXM5.jpg" },
    { id: 43, name: "Bose QuietComfort 45", price: "$329", image: "/images/boseQC45.jpg" },
    { id: 44, name: "Jabra EliteBuds 7 Pro", price: "$199", image: "/images/jabraElite7.jpg" },
    { id: 45, name: "Samsung Galaxy Buds 2", price: "$149", image: "/images/galaxyBuds2.jpg" },
    { id: 46, name: "Beats Fit Buds Pro", price: "$199", image: "/images/beatsFitPro.jpg" },
    { id: 47, name: "Sennheiser Momentum 3", price: "$299", image: "/images/sennheiserMomentum3.jpg" },
    { id: 48, name: "Anker Soundcore  3", price: "$129", image: "/images/soundcoreLiberty3.jpg" },
    { id: 49, name: "Google Pixel Buds Pro", price: "$199", image: "/images/pixelBudsPro.jpg" },
    { id: 50, name: "OnePlus Buds Pro 2", price: "$179", image: "/images/oneplusBudsPro2.jpg" },
];

  return (
    <div className="categories">
    
      <h1>Electronics</h1> {/* Main Heading */}

      {/* Smartphones & Tablets Section */}
      <h2>Smartphones & Tablets</h2> {/* Subheading */}
      <div className="product-grid">
        {smartphonesTablets.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Laptops & Computers Section */}
      <h2>Laptops & Computers</h2> {/* Subheading */}
      <div className="product-grid">
        {laptopsComputers.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Wearables Section */}
      <h2>Wearables</h2> {/* Subheading */}
      <div className="product-grid">
        {wearables.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Gaming Accessories Section */}
      <h2>Gaming Accessories</h2> {/* Subheading */}
      <div className="product-grid">
        {gamingAccessories.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>

      {/* Headphones & Earbuds Section */}
      <h2>Headphones & Earbuds</h2> {/* Subheading */}
      <div className="product-grid">
        {headphonesEarbuds.map((product) => (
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

export default Electronics;