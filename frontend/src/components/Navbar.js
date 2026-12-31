import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart, faHeart, faUser, faSearch, faTimes , faPersonDigging } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons";


const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const categoriesRef = useRef(null);
  const searchRef = useRef(null);
  const navigate = useNavigate();
   // Handle Add to Cart
   
  
   
   

  // Dummy product data
  
  const products = [
    { id: 1, name: "Men's T-Shirt", price: "$29.99", image: "/images/Men's T-Shirt.avif", description: "Premium cotton men's t-shirt with a stylish fit and breathable fabric for all-day comfort." },
    { id: 2, name: "Men's Jeans", price: "$49.99", image: "/images/Men's Jeans.avif", description: "Durable and stretchable denim jeans that offer a perfect blend of comfort and style." },
    { id: 3, name: "Men's Shoes", price: '$59.99', image: "/images/Men's Shoes.avif", description: "High-quality men's shoes with cushioned soles and a sleek design for every occasion." },
    { id: 4, name: "Men's Watch", price: '$39.99', image: "/images/Men's Watch.avif", description: "Elegant wristwatch with a durable strap and water-resistant design for daily wear." },
    { id: 5, name: "Men's Jacket", price: '$79.99', image: "/images/Men's Jacket.avif", description: "Warm and stylish jacket with a modern fit, ideal for winter and outdoor adventures." },
    { id: 6, name: "Men's Hoodie", price: '$44.99', image: "/images/Men's Hoodie.avif", description: "Soft and cozy hoodie made from premium fabric, perfect for casual and sporty looks." },
    { id: 7, name: "Men's Sneakers", price: "$69.99", image: "/images/Men's Sneakers.avif", description: "Lightweight and comfortable sneakers with superior grip, great for daily wear and workouts." },
    { id: 8, name: "Men's Belt", price: "$19.99", image: "/images/Men's Belt.avif", description: "Classic leather belt with a premium buckle, designed for both formal and casual outfits." },
    { id: 9, name: "Men's Shorts", price: "$34.99", image: "/images/Men's Shorts.avif", description: "Breathable and stretchable men's shorts, perfect for summer outings and sports activities." },
    { id: 10, name: "Sunglasses", price: "$24.99", image: "/images/Men's Sunglasses.avif", description: "Stylish UV-protected sunglasses that offer a trendy look while shielding your eyes from the sun." },
    { id: 11, name: "Women's Dress", price: "$49.99", image: "/images/Women's Dress.avif", description: "Elegant and stylish women's dress, perfect for casual outings and special occasions." },
    { id: 12, name: "Women's Jeans", price: "$59.99", image: "/images/Women's Jeans.avif", description: "Comfortable and stretchable denim jeans designed for a perfect fit and style." },
    { id: 13, name: "Women's Blouse", price: "$39.99", image: "/images/Women's Blouse.avif", description: "Lightweight and breathable women's blouse, perfect for both casual and formal wear." },
    { id: 14, name: "Women's Skirt", price: "$29.99", image: "/images/Women's Skirt.avif", description: "Trendy and comfortable skirt, ideal for summer fashion and everyday wear." },
    { id: 15, name: "Women's Jacket", price: "$89.99", image: "/images/Women's Jacket.avif", description: "Stylish and warm women's jacket, crafted for comfort and winter protection." },
    { id: 16, name: "Women's Bag", price: "$79.99", image: "/images/Women's Bag.avif", description: "Premium leather handbag with spacious compartments for everyday essentials." },
    { id: 17, name: "Women's Shoes", price: "$69",image: "/images/Women's Shoes.avif", description: "Elegant and comfortable women's shoes, perfect for both casual and formal wear." },
    { id: 18, name: "Women's Watch", price: "$59.99", image: "/images/Women's Watch.avif", description: "Classic women's watch with a sleek design and durable build for daily use." },
    { id: 19, name: "Women's Hoodie", price: "$54.99", image: "/images/Women's Hoodie.avif", description: "Cozy and warm hoodie designed for style and comfort during colder days." },
    { id: 20, name: "Sunglasses", price: "$34.99", image: "/images/Women's Sunglasses.avif", description: "Fashionable sunglasses with UV protection, perfect for outdoor activities." },
    { id: 21, name: "Running Shoes", price: "$69.99", image: "/images/Running Shoes.avif", description: "Lightweight and durable running shoes designed for comfort and performance." },
    { id: 22, name: "Casual Shoes", price: "$49.99", image: "/images/Casual Shoes.avif", description: "Trendy casual shoes with a comfortable fit, perfect for everyday wear." },
    { id: 23, name: "Formal Shoes", price: "$79.99", image: "/images/Formal Shoes.avif", description: "Sophisticated formal shoes with premium leather and excellent durability." },
    { id: 24, name: "Sneakers", price: "$59.99", image: "/images/Sneakers.avif", description: "Stylish and comfortable sneakers with a modern look and flexible sole." },
    { id: 25, name: "Sandals", price: "$39.99", image: "/images/Sandals.avif", description: "Lightweight and breathable sandals, ideal for summer fashion and casual outings." },
    { id: 26, name: "Boots", price: "$89.99", image: "/images/Boots.avif", description: "Durable and stylish boots, perfect for all-weather conditions and rugged terrain." },
    { id: 27, name: "Slip-Ons", price: "$49.99", image: "/images/Slip-Ons.avif", description: "Easy-to-wear slip-ons with a sleek design and comfortable fit for all-day wear." },
    { id: 28, name: "Loafers", price: "$59.99", image: "/images/Loafers.avif", description: "Classic and stylish loafers, crafted for comfort and elegance." },
    { id: 29, name: "Hiking Shoes", price: "$99.99", image: "/images/Hiking Shoes.avif", description: "High-performance hiking shoes with extra grip and waterproof features." },
    { id: 30, name: "Athletic Shoes", price: "$74.99", image: "/images/Athletic Shoes.avif", description: "Athletic shoes designed for maximum comfort, support, and breathability." },
{ id: 31, name: "Sunglasses", price: "$29.99", image: "/images/Sunglasses.avif", description: "Trendy and protective sunglasses, perfect for all-day sun protection." },
{ id: 32, name: "Watches", price: "$99.99", image: "/images/Watches.avif", description: "Luxury watches with modern features and timeless design." },
{ id: 33, name: "Belts", price: "$19.99", image: "/images/Belts.avif", description: "Classic leather belts designed for durability and style." },
{ id: 34, name: "Hats", price: "$24.99", image: "/images/Hats.avif", description: "Stylish and comfortable hats, perfect for outdoor wear." },
{ id: 35, name: "Scarves", price: "$14.99", image: "/images/Scarves.avif", description: "Soft and elegant scarves, ideal for adding a fashionable touch to any outfit." },
{ id: 36, name: "Wallets", price: "$34.99", image: "/images/Wallets.avif", description: "Premium leather wallets with multiple compartments for convenience." },
{ id: 37, name: "Jewelry", price: "$49.99", image: "/images/Jewelry.avif", description: "Elegant and stylish jewelry pieces to complement any outfit." },
{ id: 38, name: "Bags", price: "$79.99", image: "/images/Bags.avif", description: "Spacious and fashionable bags, perfect for everyday use." },
{ id: 39, name: "AirPods", price: "$149.99", image: "/images/AirPods.avif", description: "High-quality wireless AirPods with noise-cancellation and immersive sound." },
{ id: 40, name: "Necklace", price:"$99.99", image: "/images/necklace.jpg", description: "Elegant necklace with a timeless design, perfect for gifting or special occasions." },
{id: 41 ,name: "Yoga Pants", price: "$39.99",image: "/images/Yoga Pants.avif",description: "Comfortable and stretchable yoga pants designed for flexibility and ease of movement during workouts or casual wear." },
{ id: 42, name: "Sports Bras", price: "$29.99", image: "/images/Sports Bras.avif", description: "Supportive and breathable sports bras, perfect for high-intensity workouts and everyday comfort." },
{ id: 43, name: "Running Shorts", price: "$34.99", image: "/images/Running Shorts.avif", description: "Lightweight and moisture-wicking running shorts, ideal for jogging, gym sessions, or casual outings." },
{ id: 44, name: "Gym T-Shirts", price: "$24.99", image: "/images/Gym T-Shirts.avif", description: "Breathable and durable gym t-shirts, designed for maximum comfort and performance during workouts." },
{ id: 45, name: "Hoodies", price: "$44.99", image: "/images/Hoodies.avif", description: "Cozy and stylish hoodies, perfect for staying warm and comfortable during outdoor activities or casual wear." },
{ id: 46, name: "Trainers", price: "$69.99", image: "/images/Trainers.avif", description: "High-performance trainers with excellent grip and cushioning, designed for gym workouts and training sessions." },  
{ id: 47, name: "Water Bottles", price: "$14.99", image: "/images/Water Bottles.avif", description: "Durable and eco-friendly water bottles, perfect for staying hydrated during workouts or daily use." },  
{ id: 48, name: "Gym Bags", price: "$9.99", image: "/images/Gym Bags.avif", description: "Spacious and durable gym bags with multiple compartments, ideal for carrying workout gear and essentials." },  
{ id: 49, name: "Compression Sleeves", price: "$9.99", image: "/images/Compression Sleeves.avif", description: "Compression sleeves designed to improve blood circulation and reduce muscle fatigue during workouts." },  
{ id: 50, name: "Foam Rollers", price: "$9.99", image: "/images/Foam Rollers.avif", description: "High-density foam rollers for muscle recovery, improving flexibility, and relieving muscle tension." },  
{ id: 51, name: "iPhone 14", price:"$ 999", image: "/images/iphone14.jpg", description: "The iPhone 14 features a stunning Super Retina XDR display, advanced dual-camera system, and A15 Bionic chip for unmatched performance." },  
{ id: 52, name: "Galaxy S22", price:"$ 899", image: "/images/galaxyS22.jpg", description: "The Samsung Galaxy S22 boasts a Dynamic AMOLED display, powerful Exynos 2200 chipset, and a versatile triple-camera setup." },  
{ id: 53, name: "iPad Pro", price: "$1099", image: "/images/ipadPro.jpg", description: "The iPad Pro offers a Liquid Retina XDR display, M1 chip for desktop-class performance, and support for Apple Pencil and Magic Keyboard." },  
{ id: 54, name: "Google Pixel 7", price:"$ 799", image: "/images/pixel7.jpg", description: "The Google Pixel 7 features a Tensor G2 chip, an exceptional camera system, and a sleek design with a smooth 90Hz display." },  
{ id: 55, name: "OnePlus 10T", price:"$ 699", image: "/images/oneplus10t.jpg", description: "The OnePlus 10T delivers flagship performance with the Snapdragon 8+ Gen 1 chip, a 120Hz AMOLED display, and ultra-fast charging." },  
{ id: 56, name: "Xiaomi Mi Pad 5", price:"$ 499", image: "/images/mipad5.jpg", description: "The Xiaomi Mi Pad 5 offers a 120Hz display, Snapdragon 860 chipset, and a sleek design, making it perfect for productivity and entertainment." },  
{ id: 57, name: "Oppo Find X5", price:"$ 899", image: "/images/oppoFindX5.jpg", description: "The Oppo Find X5 features a Hasselblad camera system, Snapdragon 888 chipset, and a stunning AMOLED display with 120Hz refresh rate." },  
{ id: 58, name: "Realme GT Neo 3", price:"$ 599", image: "/images/realmeGTNeo3.jpg", description: "The Realme GT Neo 3 offers a MediaTek Dimensity 8100 chipset, 150W fast charging, and a 120Hz AMOLED display for a premium experience." },  
{ id: 59, name: "Oppo Reno 11f", price:"$ 899", image: "/images/oppo11f.jpg", description: "The Oppo Reno 11f features a 6.43-inch AMOLED display, MediaTek Dimensity 900 chipset, and a 64MP triple-camera setup." },  
{ id: 60, name: "Infinix Hot 11", price:"$ 599", image: "/images/infinixhot11.jpg", description: "The Infinix Hot 11 offers a large 6.82-inch display, MediaTek Helio G70 chipset, and a 5000mAh battery for long-lasting performance." },  
{ id: 61, name: "HP Spectre x360 Laptop", price: "$1299", image: "/images/hpSpectre.jpg", description: "The HP Spectre x360 is a premium 2-in-1 laptop with a 13.5-inch OLED display, 11th Gen Intel Core processor, and sleek design." },  
{ id: 62, name: "Lenovo ThinkPad X1", price: "$1599", image: "/images/thinkpadX1.jpg", description: "The Lenovo ThinkPad X1 Carbon is a lightweight business laptop with a 14-inch display, Intel Core i7 processor, and exceptional build quality." },  
{ id: 63, name: "Asus ROG Zephyrus", price: "$1799", image: "/images/asusROG.jpg", description: "The Asus ROG Zephyrus is a gaming powerhouse with an AMD Ryzen 9 processor, NVIDIA GeForce RTX 3070 GPU, and a 165Hz display." },  
{ id: 64, name: "Microsoft Surface Laptop", price: "$1399", image: "/images/surfaceLaptop.jpg", description: "The Microsoft Surface Laptop features a 13.5-inch PixelSense display, Intel Core i5 processor, and a sleek, lightweight design." },  
{ id: 65, name: "Acer Swift 3 Laptop", price:"$ 899", image: "/images/acerSwift3.jpg", description: "The Acer Swift 3 is a lightweight laptop with an AMD Ryzen 7 processor, 14-inch Full HD display, and all-day battery life." },  
{ id: 66, name: "Razer Blade 15", price: "$2499", image: "/images/razerBlade15.jpg", description: "The Razer Blade 15 is a premium gaming laptop with an Intel Core i7 processor, NVIDIA GeForce RTX 3080 GPU, and a 240Hz display." },  
{ id: 67, name: "MacBook Pro", price: "$1999", image: "/images/macbookPro.jpg", description: "The MacBook Pro features the M1 Pro chip, a 14-inch Liquid Retina XDR display, and up to 21 hours of battery life for ultimate performance." },  
{ id: 68, name: "Dell XPS 13", price: "$1499", image: "/images/dellXPS13.jpg", description: "The Dell XPS 13 is a compact laptop with a 13.4-inch InfinityEdge display, Intel Core i7 processor, and a premium aluminum design." },  
{ id: 69, name: "HP ProBook", price: "$1999", image: "/images/hplaptop.jpg", description: "The HP ProBook is a business laptop with a 15.6-inch display, Intel Core i7 processor, and robust security features for professionals." },  
{ id: 70, name: "Dell i5", price: "$1499", image: "/images/delli5.jpg", description: "The Dell i5 laptop features a 15.6-inch Full HD display, Intel Core i5 processor, and a sleek design for everyday productivity." },  
{ id: 71, name: "Apple Watch Series 8", price:"$399", image: "/images/appleWatch8.jpg", description: "The Apple Watch Series 8 features advanced health monitoring, a sleek design, and a always-on Retina display for seamless usability." },  
{ id: 72, name: "Samsung Galaxy Watch 5", price:"$349", image: "/images/galaxyWatch5.jpg", description: "The Samsung Galaxy Watch 5 offers advanced health tracking, a durable design, and a long-lasting battery for fitness enthusiasts." },  
{ id: 73, name: "Fitbit Charge Watch 5", price: "$179", image: "/images/fitbitCharge5.jpg", description: "The Fitbit Charge 5 features a color touchscreen, advanced health metrics, and built-in GPS for tracking your fitness journey." },  
{ id: 74, name: "Garmin Venu Watch 2", price: "$399", image: "/images/garminVenu2.jpg", description: "The Garmin Venu 2 offers a vibrant AMOLED display, advanced health monitoring, and up to 11 days of battery life." },  
{ id: 75, name: "Xiaomi Mi Band 7", price:"$ 99", image: "/images/miBand7.jpg", description: "The Xiaomi Mi Band 7 features a 1.62-inch AMOLED display, 120 sports modes, and up to 14 days of battery life." },  
{ id: 76, name: "Amazfit GTR 4", price: "$199", image: "/images/fitGTR4.jpg", description: "The Amazfit GTR 4 offers a 1.43-inch AMOLED display, dual-band GPS, and up to 14 days of battery life for fitness enthusiasts." },  
{ id: 77, name: "Huawei Watch GT 3", price: "$299", image: "/images/huaweiWatchGT3.jpg", description: "The Huawei Watch GT 3 features a 1.43-inch AMOLED display, advanced health tracking, and up to 14 days of battery life." },  
{ id: 78, name: "Fossil Gen 6", price: "$299", image: "/images/fossilGen6.jpg", description: "The Fossil Gen 6 smartwatch features a Snapdragon Wear 4100+ chip, advanced health tracking, and a stylish design." },  
{ id: 79, name: "Withings ScanWatch", price: "$299", image: "/images/withingsScanWatch.jpg", description: "The Withings ScanWatch offers ECG and SpO2 monitoring, a sleek hybrid design, and up to 30 days of battery life." },  
{ id: 80, name: "Polar Grit X Pro", price: "$429", image: "/images/polarGritXPro.jpg", description: "The Polar Grit X Pro is a rugged outdoor watch with advanced GPS, long battery life, and military-grade durability." },  
{ id: 81, name: "Logitech G Pro X", price: "$149", image: "/images/logitechGProX.jpg", description: "The Logitech G Pro X is a wireless gaming headset with Blue VO!CE microphone technology and premium sound quality." },  
{ id: 82, name: "Razer BlackWidow V3", price: "$129", image: "/images/razerBlackWidow.jpg", description: "The Razer BlackWidow V3 is a mechanical gaming keyboard with Razer Green switches and customizable RGB lighting." },  
{ id: 83, name: "SteelSeries Arctis 7", price: "$199", image: "/images/arctis7.jpg", description: "The SteelSeries Arctis 7 is a wireless gaming headset with 24-hour battery life and immersive DTS Headphone:X v2.0 surround sound." },  
{ id: 84, name: "Xbox Wireless Controller", price:"$ 59", image: "/images/xboxController.jpg", description: "The Xbox Wireless Controller offers a comfortable design, textured grip, and seamless connectivity for gaming." },  
{ id: 85, name: "PlayStation DualSense", price:"$ 69", image: "/images/dualsense.jpg", description: "The PlayStation DualSense controller features haptic feedback, adaptive triggers, and a built-in microphone for immersive gaming." },  
{ id: 86, name: "Nintendo Switch Pro", price:"$ 69", image: "/images/switchPro.jpg", description: "The Nintendo Switch Pro Controller offers a comfortable design, motion controls, and up to 40 hours of battery life." },  
{ id: 87, name: "Corsair K95 RGB Pro", price: "$199", image: "/images/corsairK95.jpg", description: "The Corsair K95 RGB Pro is a mechanical gaming keyboard with Cherry MX Speed switches and per-key RGB lighting." },  
{ id: 88, name: "HyperX Cloud II", price:"$ 99", image: "/images/hyperxCloudII.jpg", description: "The HyperX Cloud II is a gaming headset with 7.1 virtual surround sound and memory foam ear cushions for comfort." },  
{ id: 89, name: "Asus ROG Chakram", price: "$149", image: "/images/asusROGChakram.jpg", description: "The Asus ROG Chakram is a wireless gaming mouse with a joystick, customizable buttons, and RGB lighting." },  
{ id: 90, name: "Thrustmaster T300RS", price: "$399", image: "/images/thrustmasterT300RS.jpg", description: "The Thrustmaster T300RS is a force feedback racing wheel with a 1080-degree rotation and a responsive pedal set." },  
{ id: 91, name: "Apple AirPods Pro", price: "$249", image: "/images/airpodsPro.jpg", description: "The Apple AirPods Pro feature active noise cancellation, a customizable fit, and spatial audio for an immersive listening experience." },  
{ id: 92, name: "Sony WH-1000XM5", price: "$399", image: "/images/sonyXM5.jpg", description: "The Sony WH-1000XM5 headphones offer industry-leading noise cancellation, exceptional sound quality, and up to 30 hours of battery life." },  
{ id: 93, name: "Bose QuietComfort 45", price: "$329", image: "/images/boseQC45.jpg", description: "The Bose QuietComfort 45 headphones feature world-class noise cancellation, balanced sound, and up to 24 hours of battery life." },  
{ id: 94, name: "Jabra Elite 7 Pro", price: "$199", image: "/images/jabraElite7.jpg", description: "The Jabra Elite 7 Pro earbuds offer advanced noise cancellation, customizable sound, and up to 8 hours of battery life." },  
{ id: 95, name: "Samsung Galaxy Buds 2", price: "$149", image: "/images/galaxyBuds2.jpg", description: "The Samsung Galaxy Buds 2 feature active noise cancellation, a compact design, and up to 20 hours of total battery life." },  
{ id: 96, name: "Beats Fit Pro", price: "$199", image: "/images/beatsFitPro.jpg", description: "The Beats Fit Pro earbuds offer active noise cancellation, a secure fit, and up to 24 hours of battery life." },  
{ id: 97, name: "Sennheiser Momentum 3", price: "$299", image: "/images/sennheiserMomentum3.jpg", description: "The Sennheiser Momentum 3 headphones feature premium sound quality, active noise cancellation, and a luxurious design." },  
{ id: 98, name: "Anker Soundcore Liberty 3", price: "$129", image: "/images/soundcoreLiberty3.jpg", description: "The Anker Soundcore Liberty 3 earbuds offer hybrid noise cancellation, customizable sound, and up to 32 hours of battery life." },  
{ id: 99, name: "Google Pixel Buds Pro", price: "$199", image: "/images/pixelBudsPro.jpg", description: "The Google Pixel Buds Pro feature active noise cancellation, a comfortable fit, and up to 31 hours of total battery life." },  
{ id: 100, name: "OnePlus Buds Pro 2", price: "$179", image: "/images/oneplusBudsPro2.jpg", description: "The OnePlus Buds Pro 2 offer adaptive noise cancellation, Dolby Atmos support, and up to 39 hours of total battery life." },
{ id: 101, name: "Sofa Set", price: "$499", image: "/images/sofaset.jpg", description: "A luxurious sofa set designed for comfort and style, perfect for your living room." },
{ id: 102, name: "Coffee Table", price: "$199", image: "/images/Coffee Table.jpg", description: "A sleek and modern coffee table that complements any living room decor." },
{ id: 103, name: "TV Stand", price: "$299", image: "/images/TV Stand.jpg", description: "A sturdy and stylish TV stand with ample storage space for your entertainment needs." },
{ id: 104, name: "Recliner Chair", price: "$399", image: "/images/Recliner Chair.jpg", description: "A comfortable recliner chair with adjustable settings for ultimate relaxation." },
{ id: 105, name: "Bookshelf", price: "$49", image: "/images/Bookshelf.jpg", description: "A spacious bookshelf to organize and display your favorite books and decor items." },
{ id: 106, name: "Rug", price:"$ 99", image: "/images/Rug.jpg", description: "A soft and durable rug that adds warmth and texture to any room." },
{ id: 107, name: "Lamp", price:"$ 49", image: "/images/Lamp.jpg", description: "A stylish lamp that provides warm lighting and enhances your room's ambiance." },
{ id: 108, name: "Curtains", price:"$79", image: "/images/Curtains.jpg", description: "Elegant curtains that offer privacy and light control while adding a touch of sophistication." },
{ id: 109, name: "Wall Art", price:"$ 59", image: "/images/Wall Art.jpg", description: "Beautiful wall art pieces that add personality and charm to your living space." },
{ id: 110, name: "Plant Pots", price:"$ 39", image: "/images/Plant Pots.jpg", description: "Decorative plant pots to showcase your indoor plants and greenery." },
{ id: 111, name: "Queen Bed", price: "$699", image: "/images/Queen Bed.jpg", description: "A comfortable and elegant queen-sized bed for a restful night's sleep." },
{ id: 112, name: "Wardrobe", price: "$499", image: "/images/Wardrobe.jpg", description: "A spacious wardrobe with multiple compartments for organized storage." },
{ id: 113, name: "Nightstand", price:"$ 99", image: "/images/Nightstand.jpg", description: "A functional nightstand with drawers for keeping your essentials within reach." },
{ id: 114, name: "Dressing Table", price: "$199", image: "/images/Dressing Table.jpg", description: "A stylish dressing table with a mirror and storage for your beauty essentials." },
{ id: 115, name: "Mattress", price: "$299", image: "/images/Mattress.jpg", description: "A high-quality mattress designed for comfort and support for a good night's sleep." },
{ id: 116, name: "Bed Sheets", price:"$49", image: "/images/Bed Sheets.jpg", description: "Soft and cozy bed sheets available in a variety of colors and patterns." },
{ id: 117, name: "Pillows", price:"$29", image: "/images/Pillows.jpg", description: "Comfortable pillows that provide support and enhance your sleeping experience." },
{ id: 118, name: "Blanket", price:"$59", image: "/images/Blanket.jpg", description: "A warm and cozy blanket perfect for chilly nights." },
{ id: 119, name: "Mirror", price:"$89", image: "/images/Mirror.jpg", description: "A decorative mirror that adds elegance and functionality to your space." },
{ id: 120, name: "Closet Organizer", price:"$79", image: "/images/Closet Organizer.jpg", description: "A practical closet organizer to keep your clothes and accessories neatly arranged." },
{ id: 121, name: "Dining Table", price: "$399", image: "/images/Dining Table.jpg", description: "A sturdy and stylish dining table perfect for family meals and gatherings." },
{ id: 122, name: "Dining Chairs", price: "$199", image: "/images/Dining Chairs.jpg", description: "Comfortable dining chairs that complement your dining table and decor." },
{ id: 123, name: "Kitchen Cabinet", price: "$499", image: "/images/Kitchen Cabinet.jpg", description: "A functional kitchen cabinet with ample storage space for your cookware and utensils." },
{ id: 124, name: "Cookware Set", price: "$149", image: "/images/Cookware Set.jpg", description: "A high-quality cookware set for preparing delicious meals with ease." },
{ id: 125, name: "Cutlery Set", price:"$79", image: "/images/Cutlery Set.jpg", description: "A premium cutlery set that adds elegance to your dining experience." },
{ id: 126, name: "Dinnerware Set", price:"$99", image: "/images/Dinnerware Set.jpg", description: "A complete dinnerware set for serving meals in style." },
{ id: 127, name: "Blender", price:"$49", image: "/images/Blender.jpg", description: "A powerful blender for making smoothies, soups, and more." },
{ id: 128, name: "Microwave", price: "$199", image: "/images/Microwave.jpg", description: "A compact and efficient microwave for quick and easy cooking." },
{ id: 129, name: "Toaster", price:"$39", image: "/images/Toaster.jpg", description: "A reliable toaster for perfectly toasted bread and bagels." },
{ id: 130, name: "Coffee Maker", price:"$89", image: "/images/Coffee Maker.jpg", description: "A coffee maker that brews delicious coffee to start your day right." },
{ id: 131, name: "Abstract Painting", price:"$49", image: "/images/Abstract Painting.jpg", description: "A vibrant abstract painting that adds a modern touch to your walls." },
{ id: 132, name: "Vase", price:"$29", image: "/images/Vase.jpg", description: "A decorative vase for displaying flowers or as a standalone piece of art." },
{ id: 133, name: "Candles", price:"$19", image: "/images/Candles.jpg", description: "Scented candles that create a relaxing and inviting atmosphere." },
{ id: 134, name: "Decorative Mirror", price:"$99", image: "/images/Decorative Mirror.jpg", description: "A stylish decorative mirror that enhances your room's decor." },
{ id: 135, name: "Photo Frames", price:"$39", image: "/images/Photo Frames.jpg", description: "Elegant photo frames to showcase your cherished memories." },
{ id: 136, name: "Clocks", price:"$49", image: "/images/Clocks.jpg", description: "Modern clocks that add functionality and style to your walls." },
{ id: 137, name: "Plant Pots", price:"$29", image: "/images/Plant Pots.jpg", description: "Decorative plant pots to bring life and greenery into your home." },
{ id: 138, name: "Decorative Lights", price:"$59", image: "/images/Decorative Lights.jpg", description: "Decorative lights that create a warm and inviting ambiance." },
{ id: 139, name: "Throw Pillow", price:"$79", image: "/images/Throw Pillow.jpg", description: "Soft and stylish throw pillows to enhance your seating comfort." },
{ id: 140, name: "Wall Shelf", price:"$69", image: "/images/Wall Shelf.jpg", description: "A versatile wall shelf for displaying decor items and organizing space." },
{ id: 141, name: "Office Desk", price: "$299", image: "/images/Office Desk.jpg", description: "A spacious and ergonomic office desk for productivity and comfort." },
{ id: 142, name: "Office Chair", price: "$199", image: "/images/Office Chair.jpg", description: "A comfortable office chair with adjustable features for long working hours." },
{ id: 143, name: "Bookshelf", price: "$149", image: "/images/Bookshelf.jpg", description: "A sturdy bookshelf for organizing books and office supplies." },
{ id: 144, name: "Filing Cabinet", price:"$ 99", image: "/images/Filing Cabinet.jpg", description: "A secure filing cabinet for organizing important documents." },
{ id: 145, name: "Desk Lamp", price:"$49", image: "/images/Desk Lamp.jpg", description: "A functional desk lamp for focused lighting during work or study." },
{ id: 146, name: "Monitor Stand", price:"$29", image: "/images/Monitor Stand.jpg", description: "A monitor stand to elevate your screen for better ergonomics." },
{ id: 147, name: "Whiteboard", price:"$59", image: "/images/Whiteboard.jpg", description: "A durable whiteboard for brainstorming and organizing ideas." },
{ id: 148, name: "Printer Stand", price:"$79", image: "/images/Printer Stand.jpg", description: "A compact printer stand to keep your workspace organized." },
{ id: 149, name: "Office Sofa", price: "$399", image: "/images/Office Sofa.jpg", description: "A comfortable office sofa for relaxing during breaks or meetings." },
{ id: 150, name: "Conference Table", price: "$499", image: "/images/Conference Table.jpg", description: "A professional conference table for meetings and collaborative work." },
{ id: 151, name: "Moisturizer", price: "$1.99", image: "/images/Moisturizer.jpg", description: "A hydrating moisturizer that nourishes and protects your skin, leaving it soft and smooth." },
{ id: 152, name: "Face Wash", price: "$39.99", image: "/images/Face Wash.jpg", description: "A gentle face wash that cleanses your skin without stripping away its natural moisture." },
{ id: 153, name: "Sunscreen", price: "$19.99", image: "/images/Sunscreen.jpg", description: "A lightweight sunscreen that provides broad-spectrum protection against harmful UV rays." },
{ id: 154, name: "Serum", price: "$49.99", image: "/images/Serum.jpg", description: "A potent serum that targets specific skin concerns like wrinkles, dark spots, and hydration." },
{ id: 155, name: "Night Cream", price: "$49.99", image: "/images/Night Cream.jpg", description: "A nourishing night cream that repairs and rejuvenates your skin while you sleep." },
{ id: 156, name: "Face Mask", price: "$49.99", image: "/images/Face Mask.jpg", description: "A revitalizing face mask that detoxifies and refreshes your skin for a healthy glow." },
{ id: 157, name: "Toner", price: "$49.99", image: "/images/Toner.jpg", description: "A balancing toner that preps your skin for better absorption of skincare products." },
{ id: 158, name: "Eye Cream", price: "$49.99", image: "/images/Eye Cream.jpg", description: "A soothing eye cream that reduces puffiness, dark circles, and fine lines." },
{ id: 159, name: "Exfoliator", price: "$29.99", image: "/images/Exfoliator.jpg", description: "A gentle exfoliator that removes dead skin cells, revealing a brighter complexion." },
{ id: 160, name: "Cleansing Oil", price: "$39.99", image: "/images/Cleansing Oil.jpg", description: "A nourishing cleansing oil that effectively removes makeup and impurities." },
{ id: 161, name: "Shampoo", price: "$24.99", image: "/images/Shampoo.jpg", description: "A nourishing shampoo that cleanses and strengthens your hair for a healthy shine." },
{ id: 162, name: "Conditioner", price: "$24.99", image: "/images/Conditioner.jpg", description: "A hydrating conditioner that softens and detangles your hair for smooth manageability." },
{ id: 163, name: "Hair Mask", price: "$24.99", image: "/images/Hair Mask.jpg", description: "A deep-conditioning hair mask that repairs and restores damaged hair." },
{ id: 164, name: "Hair Oil", price: "$24.99", image: "/images/Hair Oil.jpg", description: "A nourishing hair oil that promotes hair growth and adds shine to your locks." },
{ id: 165, name: "Hair Serum", price: "$24.99", image: "/images/Hair Serum.jpg", description: "A lightweight hair serum that tames frizz and adds a silky finish to your hair." },
{ id: 166, name: "Hair Spray", price: "$24.99", image: "/images/Hair Spray.jpg", description: "A strong-hold hair spray that keeps your hairstyle in place all day long." },
{ id: 167, name: "Hair Gel", price: "$24.99", image: "/images/Hair Gel.jpg", description: "A versatile hair gel that provides a firm hold and a sleek finish." },
{ id: 168, name: "Hair Dye", price: "$24.99", image: "/images/Hair Dye.jpg", description: "A long-lasting hair dye that delivers vibrant and natural-looking color." },
{ id: 169, name: "Scalp Scrub", price: "$24.99", image: "/images/Scalp Scrub.jpg", description: "A refreshing scalp scrub that exfoliates and promotes a healthy scalp." },
{ id: 170, name: "Heat Protectant", price: "$24.99", image: "/images/Heat Protectant.jpg", description: "A heat protectant spray that shields your hair from damage caused by styling tools." },
{ id: 171, name: "Foundation", price: "$19.99", image: "/images/Foundation.jpg", description: "A lightweight foundation that provides flawless coverage and a natural finish." },
{ id: 172, name: "Lipstick", price: "$19.99", image: "/images/Lipstick.jpg", description: "A long-lasting lipstick that delivers rich color and a comfortable wear." },
{ id: 173, name: "Mascara", price: "$19.99", image: "/images/Mascara.jpg", description: "A volumizing mascara that enhances your lashes for a bold and dramatic look." },
{ id: 174, name: "Eyeshadow Palette", price: "$19.99", image: "/images/Eyeshadow Palette.jpg", description: "A versatile eyeshadow palette with a range of shades for creating stunning eye looks." },
{ id: 175, name: "Blush", price: "$19.99", image: "/images/Blush.jpg", description: "A pigmented blush that adds a natural flush of color to your cheeks." },
{ id: 176, name: "Concealer", price: "$19.99", image: "/images/Concealer.jpg", description: "A high-coverage concealer that hides imperfections and brightens your under-eye area." },
{ id: 177, name: "Highlighter", price: "$19.99", image: "/images/Highlighter.jpg", description: "A radiant highlighter that adds a luminous glow to your skin." },
{ id: 178, name: "Setting Spray", price: "$19.99", image: "/images/Setting Spray.jpg", description: "A long-lasting setting spray that keeps your makeup in place all day." },
{ id: 179, name: "Eyebrow Pencil", price: "$19.99", image: "/images/Eyebrow Pencil.jpg", description: "A precise eyebrow pencil that helps you define and shape your brows effortlessly." },
{ id: 180, name: "Eyeliner", price: "$19.99", image: "/images/Eyeliner.jpg", description: "A smooth eyeliner that glides on easily for a sharp and defined look." },
{ id: 181, name: "Perfume", price: "$59.99", image: "/images/Perfume.jpg", description: "A luxurious perfume with a captivating fragrance that lasts all day." },
{ id: 182, name: "Cologne", price: "$59.99", image: "/images/Cologne.jpg", description: "A sophisticated cologne with a fresh and masculine scent." },
{ id: 183, name: "Body Mist", price: "$59.99", image: "/images/Body Mist.jpg", description: "A refreshing body mist that leaves you feeling energized and smelling great." },
{ id: 184, name: "Roll-On Perfume", price: "$59.99", image: "/images/Roll-On Perfume.jpg", description: "A convenient roll-on perfume for on-the-go fragrance touch-ups." },
{ id: 185, name: "Scented Candle", price: "$59.99", image: "/images/Scented Candle.jpg", description: "A beautifully scented candle that creates a relaxing and inviting atmosphere." },
{ id: 186, name: "Room Spray", price: "$59.99", image: "/images/Room Spray.jpg", description: "A fragrant room spray that instantly freshens up your living space." },
{ id: 187, name: "Essential Oil", price: "$59.99", image: "/images/Essential Oil.jpg", description: "A pure essential oil that can be used for aromatherapy, massage, or skincare." },
{ id: 188, name: "Perfume Oil", price: "$59.99", image: "/images/Perfume Oil.jpg", description: "A concentrated perfume oil that delivers a long-lasting and intimate fragrance." },
{ id: 189, name: "Solid Perfume", price: "$59.99", image: "/images/Solid Perfume.jpg", description: "A portable solid perfume that provides a subtle and lasting scent." },
{ id: 190, name: "Aftershave", price: "$59.99", image: "/images/Aftershave.jpg", description: "A soothing aftershave that calms and hydrates your skin after shaving." },
{ id: 191, name: "Beard Oil", price: "$19.99", image: "/images/Beard Oil.jpg", description: "A nourishing beard oil that softens and conditions your beard for a healthy look." },
{ id: 192, name: "Shaving Cream", price: "$14.99", image: "/images/Shaving Cream.jpg", description: "A rich shaving cream that provides a smooth and comfortable shave." },
{ id: 193, name: "Aftershave Balm", price: "$22.99", image: "/images/Aftershave Balm.jpg", description: "A calming aftershave balm that soothes and moisturizes your skin post-shave." },
{ id: 194, name: "Face Scrub", price: "$17.99", image: "/images/Face Scrub.jpg", description: "An exfoliating face scrub that removes dead skin cells and unclogs pores." },
{ id: 195, name: "Hair Wax", price: "$12.99", image: "/images/Hair Wax.jpg", description: "A strong-hold hair wax that helps you style your hair with precision." },
{ id: 196, name: "Beard Comb", price:" $9.99", image: "/images/Beard Comb.jpg", description: "A durable beard comb that helps you groom and style your beard effortlessly." },
{ id: 197, name: "Trimmer", price: "$49.99", image: "/images/Trimmer.jpg", description: "A precision trimmer for maintaining your beard, mustache, or hair with ease." },
{ id: 198, name: "Deodorant", price: "$10.99", image: "/images/Deodorant.jpg", description: "A long-lasting deodorant that keeps you feeling fresh and confident all day." },
{ id: 199, name: "Razor", price:" $2.99", image: "/images/Razor.jpg", description: "A sharp and durable razor for a clean and smooth shave." },
{ id: 200, name: "Styling Cream", price: "$16.99", image: "/images/Styling Cream.jpg", description: "A versatile styling cream that adds texture and hold to your hair." },
{ id: 201, name: "Treadmill", price: "$599", image: "/images/Treadmill.jpg", description: "A high-quality treadmill for effective cardio workouts at home or in the gym." },
{ id: 202, name: "Dumbbell Set", price: "$89", image: "/images/Dumbbell Set.jpg", description: "A versatile dumbbell set for strength training and muscle building." },
{ id: 203, name: "Yoga Mat", price: "$29", image: "/images/Yoga Mat.jpg", description: "A durable and non-slip yoga mat for comfortable yoga and fitness sessions." },
{ id: 204, name: "Resistance Bands", price: "$19", image: "/images/Resistance Bands.jpg", description: "A set of resistance bands for strength training, stretching, and rehabilitation." },
{ id: 205, name: "Exercise Bike", price: "$399", image: "/images/Exercise Bike.jpg", description: "A sturdy exercise bike for low-impact cardio workouts at home." },
{ id: 206, name: "Kettlebell", price: "$49", image: "/images/Kettlebell.jpg", description: "A high-quality kettlebell for dynamic strength and conditioning exercises." },
{ id: 207, name: "Jump Rope", price: "$9", image: "/images/Jump Rope.jpg", description: "A lightweight and adjustable jump rope for cardio and endurance training." },
{ id: 208, name: "Pull-Up Bar", price: "$39", image: "/images/Pull-Up Bar.jpg", description: "A sturdy pull-up bar for upper body strength training at home." },
{ id: 209, name: "Rowing Machine", price: "$499", image: "/images/Rowing Machine.jpg", description: "A full-body workout machine for cardio and strength training." },
{ id: 210, name: "Elliptical Trainer", price: "$699", image: "/images/Elliptical Trainer.jpg", description: "A low-impact elliptical trainer for effective cardio workouts." },
{ id: 211, name: "Protein Powder", price: "$59", image: "/images/Protein Powder.jpg", description: "A high-quality protein powder to support muscle recovery and growth." },
{ id: 212, name: "Creatine", price: "$29", image: "/images/Creatine.jpg", description: "A pure creatine supplement to enhance strength and performance." },
{ id: 213, name: "Multivitamins", price: "$19", image: "/images/Multivitamins.jpg", description: "A comprehensive multivitamin to support overall health and wellness." },
{ id: 214, name: "BCAA", price:"$39", image: "/images/BCAA.jpg", description: "Branched-chain amino acids to support muscle recovery and reduce fatigue." },
{ id: 215, name: "Pre-Workout", price: "$49", image: "/images/Pre-Workout.jpg", description: "A powerful pre-workout supplement to boost energy and focus during workouts." },
{ id: 216, name: "Fish Oil", price: "$29", image: "/images/Fish Oil.jpg", description: "A high-quality fish oil supplement to support heart and brain health." },
{ id: 217, name: "Glutamine", price: "$19", image: "/images/Glutamine.jpg", description: "A glutamine supplement to support muscle recovery and immune function." },
{ id: 218, name: "Mass Gainer", price: "$69", image: "/images/Mass Gainer.jpg", description: "A high-calorie mass gainer to support muscle growth and weight gain." },
{ id: 219, name: "Collagen Powder", price: "$49", image: "/images/Collagen Powder.jpg", description: "A collagen supplement to support skin, hair, and joint health." },
{ id: 220, name: "Whey Isolate", price: "$79", image: "/images/Whey Isolate.jpg", description: "A pure whey protein isolate for fast absorption and muscle recovery." },
{ id: 221, name: "Energy Bars", price: "$9", image: "/images/Energy Bars.jpg", description: "Nutritious energy bars for a quick and convenient source of energy." },
{ id: 222, name: "Electrolyte Drink", price: "$19", image: "/images/Electrolyte Drink.jpg", description: "A refreshing electrolyte drink to replenish fluids and minerals after workouts." },
{ id: 223, name: "Recovery Shake", price: "$29", image: "/images/Recovery Shake.jpg", description: "A post-workout recovery shake to support muscle repair and growth." },
{ id: 224, name: "Protein Bars", price: "$12", image: "/images/Protein Bars.jpg", description: "Delicious protein bars for a convenient and healthy snack." },
{ id: 225, name: "Carb Gel", price: "$5", image: "/images/Carb Gel.jpg", description: "A quick-acting carb gel for energy during endurance activities." },
{ id: 226, name: "Amino Acids", price: "$39", image: "/images/Amino Acids.jpg", description: "Essential amino acids to support muscle recovery and performance." },
{ id: 227, name: "Energy Gel", price: "$7", image: "/images/Energy Gel.jpg", description: "A fast-absorbing energy gel for sustained performance during workouts." },
{ id: 228, name: "Hydration Pack", price: "$49", image: "/images/Hydration Pack.jpg", description: "A convenient hydration pack for staying hydrated during outdoor activities." },
{ id: 229, name: "Protein Cookies", price: "$12", image: "/images/Protein Cookies.jpg", description: "Delicious protein cookies for a tasty and nutritious snack." },
{ id: 230, name: "Recovery Powder", price: "$29", image: "/images/Recovery Powder.jpg", description: "A recovery powder to support muscle repair and reduce soreness after workouts." },
{ id: 231, name: "Yoga Mat", price: "$29", image: "/images/Yoga Mat.jpg", description: "A comfortable and non-slip yoga mat for yoga and fitness routines." },
{ id: 232, name: "Meditation Cushion", price: "$39", image: "/images/Meditation Cushion.jpg", description: "A supportive meditation cushion for comfortable and focused meditation sessions." },
{ id: 233, name: "Yoga Block", price: "$9", image: "/images/Yoga Block.jpg", description: "A durable yoga block to assist with alignment and stability in yoga poses." },
{ id: 234, name: "Yoga Strap", price: "$12", image: "/images/Yoga Strap.jpg", description: "A flexible yoga strap to improve flexibility and deepen stretches." },
{ id: 235, name: "Meditation Timer", price: "$19", image: "/images/Meditation Timer.jpg", description: "A simple and effective meditation timer to enhance your practice." },
{ id: 236, name: "Essential Oils", price: "$29", image: "/images/Essential Oils.jpg", description: "A set of essential oils for aromatherapy and relaxation." },
{ id: 237, name: "Incense Sticks", price: "$9", image: "/images/Incense Sticks.jpg", description: "Fragrant incense sticks to create a calming and peaceful atmosphere." },
{ id: 238, name: "Yoga Towel", price: "$19", image: "/images/Yoga Towel.jpg", description: "A soft and absorbent yoga towel for hot yoga and fitness sessions." },
{ id: 239, name: "Yoga Bolster", price: "$39", image: "/images/Yoga Bolster.jpg", description: "A supportive yoga bolster for restorative yoga and relaxation." },
{ id: 240, name: "Meditation Blanket", price: "$29", image: "/images/Meditation Blanket.jpg", description: "A cozy meditation blanket for warmth and comfort during meditation." },
{ id: 241, name: "Vitamin C", price: "$19", image: "/images/Vitamin C.jpg", description: "A potent vitamin C supplement to support immune health and skin vitality." },
{ id: 242, name: "Vitamin D", price: "$29", image: "/images/Vitamin D.jpg", description: "A vitamin D supplement to support bone health and immune function." },
{ id: 243, name: "Probiotics", price: "$39", image: "/images/Probiotics.jpg", description: "A high-quality probiotic supplement to support gut health and digestion." },
{ id: 244, name: "Zinc Supplements", price: "$9", image: "/images/Zinc Supplements.jpg", description: "A zinc supplement to support immune health and overall wellness." },
{ id: 245, name: "Ashwagandha", price: "$19", image: "/images/Ashwagandha.jpg", description: "An ashwagandha supplement to reduce stress and support energy levels." },
{ id: 246, name: "Turmeric Capsules", price: "$29", image: "/images/Turmeric Capsules.jpg", description: "A turmeric supplement to support joint health and reduce inflammation." },
{ id: 247, name: "Fish Oil", price: "$39", image: "/images/Fish Oil.jpg", description: "A high-quality fish oil supplement for heart and brain health." },
{ id: 248, name: "Multivitamin Gummies", price: "$19", image: "/images/Multivitamin Gummies.jpg", description: "Delicious multivitamin gummies for daily nutritional support." },
{ id: 249, name: "Magnesium Supplements", price: "$29", image: "/images/Magnesium Supplements.jpg", description: "A magnesium supplement to support muscle relaxation and sleep quality." },
{ id: 250, name: "Iron Tablets", price: "$19", image: "/images/Iron Tablets.jpg", description: "Iron tablets to support energy levels and overall health." },
{ id: 251, name: "Potato Chips", price: "$5.99", image: "/images/Potato Chips.jpg", description: "Crispy and salty potato chips, perfect for snack time." },
{ id: 252, name: "Chocolate Bars", price: "$4.49", image: "/images/Chocolate Bars.jpg", description: "Delicious and smooth chocolate bars for a sweet treat." },
{ id: 253, name: "Popcorn", price: "$6.99", image: "/images/Popcorn.jpg", description: "Light, airy, and buttery popcorn, ideal for movie nights." },
{ id: 254, name: "Trail Mix", price: "$4.49", image: "/images/Trail Mix.jpg", description: "A nutritious mix of nuts, dried fruits, and chocolate for a quick energy boost." },
{ id: 255, name: "Cookies", price: "$6.99", image: "/images/Cookies.jpg", description: "Soft and crunchy cookies loaded with chocolate chips and flavor." },
{ id: 256, name: "Granola Bars", price: "$4.49", image: "/images/Granola Bars.jpg", description: "A healthy and filling snack bar packed with oats, nuts, and honey." },
{ id: 257, name: "Pretzels", price: "$6.99", image: "/images/Pretzels.jpg", description: "Crunchy, salty pretzels perfect for munching on the go." },
{ id: 258, name: "Nuts", price: "$6.99", image: "/images/Nuts.jpg", description: "A mix of premium nuts offering a crunchy and nutritious snack." },
{ id: 259, name: "Crackers", price: "$5.99", image: "/images/Crackers.jpg", description: "Light and crispy crackers that pair perfectly with cheese and dips." },
{ id: 260, name: "Dried Fruits", price: "$7.99", image: "/images/Dried Fruits.jpg", description: "Naturally sweet and chewy dried fruits, packed with vitamins." },
{ id: 261, name: "Apples", price: "$6.99", image: "/images/Apples.jpg", description: "Fresh, juicy apples rich in fiber and nutrients." },
{ id: 262, name: "Bananas", price: "$6.99", image: "/images/Bananas.jpg", description: "Sweet and ripe bananas, perfect for snacking and smoothies." },
{ id: 263, name: "Carrots", price: "$4.49", image: "/images/Carrots.jpg", description: "Crunchy and nutritious carrots, great for salads and snacks." },
{ id: 264, name: "Tomatoes", price: "$6.99", image: "/images/Tomatoes.jpg", description: "Fresh and juicy tomatoes, perfect for cooking and salads." },
{ id: 265, name: "Lettuce", price: "$6.99", image: "/images/Lettuce.jpg", description: "Crisp and fresh lettuce, ideal for salads and sandwiches." },
{ id: 266, name: "Oranges", price: "$4.49", image: "/images/Oranges.jpg", description: "Citrusy and refreshing oranges, rich in vitamin C." },
{ id: 267, name: "Broccoli", price: "$6.99", image: "/images/Broccoli.jpg", description: "Green and crunchy broccoli, loaded with health benefits." },
{ id: 268, name: "Cucumbers", price: "$6.99", image: "/images/Cucumbers.jpg", description: "Cool and crisp cucumbers, great for hydration and salads." },
{ id: 269, name: "Bell Peppers", price: "$5.99", image: "/images/Bell Peppers.jpg", description: "Colorful and sweet bell peppers, perfect for cooking and salads." },
{ id: 270, name: "Spinach", price: "$7.99", image: "/images/Spinach.jpg", description: "Fresh green spinach, full of iron and nutrients." },
{ id: 271, name: "Soda", price: "$6.99", image: "/images/Soda.jpg", description: "Refreshing and fizzy soda, perfect for any occasion." },
{ id: 272, name: "Juice", price: "$6.99", image: "/images/Juice.jpg", description: "Fresh and natural fruit juice, full of vitamins." },
{ id: 273, name: "Energy Drink", price: "$4.49", image: "/images/Energy Drink.jpg", description: "A powerful energy boost in a can." },
{ id: 274, name: "Tea", price: "$6.99", image: "/images/Tea.jpg", description: "Aromatic and soothing tea for relaxation." },
{ id: 275, name: "Coffee", price: "$6.99", image: "/images/Coffee.jpg", description: "Rich and bold coffee to kickstart your day." },
{ id: 276, name: "Water", price: "$4.49", image: "/images/Water.jpg", description: "Pure and refreshing bottled water." },
{ id: 277, name: "Smoothie", price: "$6.99", image: "/images/Smoothie.jpg", description: "Delicious and healthy blended fruit smoothie." },
{ id: 278, name: "Milkshake", price: "$6.99", image: "/images/Milkshake.jpg", description: "Creamy and sweet milkshake with various flavors." },
{ id: 279, name: "Iced Tea", price: "$5.99", image: "/images/Iced Tea.jpg", description: "Refreshing and chilled iced tea with lemon." },
{ id: 280, name: "Sparkling Water", price: "$7.99", image: "/images/Sparkling Water.jpg", description: "Bubbly and refreshing sparkling water." },
{ id: 281, name: "Truffle Oil", price: "$19.99", image: "/images/Truffle Oil.jpg", description: "A luxurious finishing oil infused with aromatic truffle essence, perfect for drizzling over pasta, risotto, or gourmet dishes." },
{ id: 282, name: "Artisan Cheese", price: "$14.99", image: "/images/Artisan Cheese.jpg", description: "Handcrafted, premium-quality cheese made using traditional techniques, offering a rich and complex flavor profile." },
{ id: 283, name: "Extra Virgin Olive Oil", price: "$12.49", image: "/images/Olive Oil.jpg", description: "Cold-pressed, high-quality extra virgin olive oil with a smooth, fruity taste, ideal for salads and cooking." },
{ id: 284, name: "Premium Caviar", price: "$49.99", image: "/images/Caviar.jpg", description: "Exquisite, high-grade caviar with delicate, buttery pearls, sourced for the most refined palates." },
{ id: 285, name: "Pure Saffron", price: "$29.99", image: "/images/Saffron.jpg", description: "Finest-grade saffron strands known for their deep aroma and vibrant color, ideal for enhancing gourmet dishes." },
{ id: 286, name: "Aged Balsamic Vinegar", price: "$9.99", image: "/images/Balsamic Vinegar.jpg", description: "Rich, aged balsamic vinegar with a perfect balance of sweetness and acidity, ideal for dressings and marinades." },
{ id: 287, name: "Foie Gras", price: "$39.99", image: "/images/Foie Gras.jpg", description: "A gourmet delicacy with a smooth, buttery texture and rich flavor, traditionally served with toast or paired with wine." },
{ id: 288, name: "Smoked Salmon", price: "$24.99", image: "/images/Smoked Salmon.jpg", description: "Premium smoked salmon with a delicate, smoky aroma, perfect for bagels, salads, or fine dining recipes." },
{ id: 289, name: "Truffle Salt", price: "$14.99", image: "/images/Truffle Salt.jpg", description: "A gourmet seasoning infused with real truffle flakes, enhancing the flavor of any dish with its earthy aroma." },
{ id: 290, name: "Gourmet Pâté", price: "$19.99", image: "/images/Pâté.jpg", description: "A luxurious spread made from finely blended meats and spices, perfect for crackers, toast, or charcuterie boards." },
{ id: 291, name: "Organic Apples", price: "$6.99", image: "/images/Organic Apples.jpg", description: "Crisp and naturally sweet organic apples, free from pesticides and perfect for snacking or baking." },
{ id: 292, name: "Organic Bananas", price: "$6.99", image: "/images/Organic Bananas.jpg", description: "Fresh, naturally ripened organic bananas, rich in potassium and perfect for smoothies or snacks." },
{ id: 293, name: "Organic Carrots", price: "$4.49", image: "/images/Organic Carrots.jpg", description: "Sweet and crunchy organic carrots, great for snacking, juicing, or adding to your favorite dishes." },
{ id: 294, name: "Organic Tomatoes", price: "$6.99", image: "/images/Organic Tomatoes.jpg", description: "Juicy, vine-ripened organic tomatoes, ideal for salads, sandwiches, and homemade sauces." },
{ id: 295, name: "Organic Lettuce", price: "$6.99", image: "/images/Organic Lettuce.jpg", description: "Fresh and crisp organic lettuce, perfect for salads, wraps, and healthy meals." },
{ id: 296, name: "Organic Oranges", price: "$4.49", image: "/images/Organic Oranges.jpg", description: "Sweet and juicy organic oranges, rich in vitamin C and perfect for fresh juice or snacking." },
{ id: 297, name: "Organic Broccoli", price: "$6.99", image: "/images/Organic Broccoli.jpg", description: "Nutrient-packed organic broccoli, great for steaming, stir-fries, or adding to your favorite meals." },
{ id: 298, name: "Organic Cucumber", price: "$6.99", image: "/images/Organic Cucumbers.jpg", description: "Refreshing and hydrating organic cucumbers, ideal for salads, sandwiches, or snacking." },
{ id: 299, name: "Organic Bell Peppers", price: "$5.99", image: "/images/Organic Bell Peppers.jpg", description: "Colorful, sweet organic bell peppers, perfect for roasting, stuffing, or adding to fresh dishes." },
{ id: 300, name: "Organic Spinach", price: "$7.99", image: "/images/Organic Spinach.jpg", description: "Leafy green organic spinach, packed with vitamins and perfect for salads, smoothies, or cooking." },
{ id: 301, name: "Sports Shoes", price: "$49.99", image: "/images/shoes.avif", rating: 0, description: "Durable and stylish sports shoes for running and training." },
{ id: 302, name: "Headphones", price: "$32.32", image: "/images/Headphones.avif", rating: 0, description: "High-quality wireless headphones with deep bass and noise cancellation." },
{ id: 303, name: "Cosmetics", price: "$9.99", image: "/images/Cosmetics.avif", rating: 0, description: "A premium set of cosmetics for flawless beauty and skincare." },
{ id: 304, name: "HD Camera", price: "$19.99", image: "/images/HD Camera.avif", rating: 0, description: "Compact HD camera with high-resolution imaging and video recording." },
{ id: 305, name: "Laptop", price: "$9.99", image: "/images/laptop.avif", rating: 0, description: "Lightweight and powerful laptop for work and entertainment." },
{ id: 306, name: "Sofas", price: "$19.99", image: "/images/Soofas.avif", rating: 0, description: "Elegant and comfortable sofas to enhance your living space." },
{ id: 307, name: "Bicycle", price: "$9.99", image: "/images/bicycle.avif", rating: 0, description: "Sturdy and lightweight bicycle for urban and off-road riding." },
{ id: 308, name: "Cosmetics and Body Care", price: "$19.99", image: "/images/cosmetics and body care.avif", rating: 0, description: "A premium collection of cosmetics and body care essentials." },
{ id: 309, name: "Food and Beverage", price: "$19.99", image: "/images/food and beverage.avif", rating: 0, description: "Delicious and healthy food and beverage options for all tastes." },
{ id: 310, name: "Furniture and Decor", price: "$19.99", image: "/images/furniture and decor.avif", rating: 0, description: "Stylish furniture and decor to enhance your home or office." },
{ id: 311, name: "Health and Wellness", price: "$19.99", image: "/images/health and wellness.avif", rating: 0, description: "Essential health and wellness products for a better lifestyle." },
{ id: 312, name: "Household Items", price: "$19.99", image: "/images/household items.avif", rating: 0, description: "Everyday household essentials to make life easier." },
{ id: 313, name: "Media", price: "$19.99", image: "/images/media.avif", rating: 0, description: "Latest media products, including books, movies, and music." },
{ id: 314, name: "Pet Care", price: "$19.99", image: "/images/pet care.avif", rating: 0, description: "Premium pet care products for your furry friends." },
{ id: 315, name: "125 Bike", price: "$1000", image: "/images/bike125.jpg", rating: 0, description: "Powerful 125cc bike with a sleek design and fuel efficiency." },
];

function searchProducts(query) {
    return products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase())
    );
   
}

function search() {
    const query = document.getElementById("searchInput").value;
    const results = searchProducts(query);
    displayResults(results);
}

function displayResults(results) {
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = ""; // Clear previous results

    if (results.length === 0) {
        resultsDiv.innerHTML = "<p>No products found.</p>";
        return;
    }

    results.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.innerHTML = `
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p>Price: $${product.price}</p>
            <img src="${product.image}" alt="${product.name}" width="100" />
        `;
        resultsDiv.appendChild(productDiv);
    });
}



  

  // Categories data
  const categories = [
    { name: "Fashion & Apparel", path: "/categories" },
    { name: "Electronics", path: "/electronics" },
    { name: "Home & Furniture", path: "/HomeFurniture" },
    { name: "Beauty & Personal Care", path: "/BeautyPersonalCare" },
    { name: "Health & Fitness", path: "/Health_Fitness" },
    { name: "Food & Beverage", path: "/Food_Beverage" },
  ];

  // Handle search input change
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      const results = products.filter((product) =>
        product.name.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results);      
    } else {
      setSearchResults([]);
    }
  };

  // Clear search input and results
  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
  };

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoriesRef.current && !categoriesRef.current.contains(e.target)) {
        setIsCategoriesOpen(false);
        setActiveCategory(null);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchResults([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Open product modal
  const openProductModal = (product) => {
    setSelectedProduct(product);
  };

  // Close product modal
  const closeProductModal = () => {
    setSelectedProduct(null);
  };

    // Handle Add to Cart
    const handleAddToCart = () => {
      if(selectedProduct){        
        navigate("/payment", {
          state: {
            product: selectedProduct,
          },
        });
        setSelectedProduct(null)
      }
    };

  return (
    <nav className="navbar">
      <div className="logo">🛒 PersonaCartAI</div>
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <div
          className="categories-1"
          onMouseEnter={() => setIsCategoriesOpen(true)}
          ref={categoriesRef}
        >
          <span className="categories-1-link">Categories</span>
          {isCategoriesOpen && (
            <div className="dropdown-menu">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`dropdown-item ${activeCategory === index ? "active" : ""}`}
                  onMouseEnter={() => setActiveCategory(index)}
                  onClick={() => {
                    navigate(category.path);
                    setIsCategoriesOpen(false);
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
          )}
        </div>
        <Link to="/blog">Blog</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className="search-bar" ref={searchRef}>
        <input type="text" placeholder="Search..." value={searchQuery} onChange={handleSearchChange} />
        <button onClick={clearSearch}>
          {searchQuery ? <FontAwesomeIcon icon={faTimes} /> : <FontAwesomeIcon icon={faSearch} />}
        </button>
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((product) => (
              <div key={product.id} className="search-result-item" onClick={() => openProductModal(product)}>
                <img src={product.image} alt={product.name} />
                <div>
                  <h4>{product.name}</h4>
                  <p>{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="icons">
      <Link to="/WhiteList">
          <FontAwesomeIcon icon={faHeart} />
        </Link>
        <Link to="/Recommendation">
          <FontAwesomeIcon icon={faPersonDigging} />
        </Link>
       
        <a href="https://wa.me/923094296052" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faWhatsapp} />
        </a>
        <Link to="/user_dashbord">
          <FontAwesomeIcon icon={faUser} />
        </Link>
        <Link to='/login'>
          <FontAwesomeIcon icon={faSignOutAlt} />
        </Link>
      {/* <FontAwesomeIcon icon={faSignOutAlt}  onClick={navigate('/login')}/>     */}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeProductModal}>
              &times;
            </span>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <h2>{selectedProduct.name}</h2>
            <p>Price: {selectedProduct.price}</p>
            <p>{selectedProduct.description}</p>
            <button onClick={handleAddToCart} className="color" > Add to cart</button>
            
          </div>
        </div>
      )}
    </nav>
  );
};


export default Navbar;


