// ProductRecommendation.js
import { color } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';


const Recommendation = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // Fetch categories from API on component mount
  const fetchCategories = async () => {
    try {
    //   const res = await fetch('http://127.0.0.1:5000/products');
    //   const data = await res.json();
    //   console.log(data)
      setCategories([
        
        'Turtle Check Men Navy Blue Shirt',
        'Peter England Men Party Blue Jeans',
        'Titan Women Silver Watch',
        
        'Puma Men Grey T-shirt',
        'Inkfruit Mens Chain Reaction T-shirt',
        'Fabindia Men Striped Green Shirt',
        'Jealous 21 Women Purple Shirt',
        'Puma Men Pack of 3 Socks',
        'Skagen Men Black Watch',
        'Puma Men Future Cat Remix SF Black Casual Shoes',
        'Fossil Women Black Huarache Weave Belt',
        'Fila Men Cush Flex Black Slippers',
        'Murcia Women Blue Handbag',
        'Ben 10 Boys Navy Blue Slippers',
        
        'Police Men Black Dial Watch PL12889JVSB',
        'Gini and Jony Girls Knit White Top',
        'Bwitch Beige Full-Coverage Bra BW335',
        'Baggit Women Brown Handbag',
        'CASIO G-Shock Men Black Digital Watch G-7710-1DR G223',
        'ADIDAS Men Spry M Black Sandals',
        'Timberland Unisex Rubber Sole Brush Shoe Accessories',
        'ADIDAS Men Lfc Auth Hood Grey Sweatshirts',
        'David Beckham Signature Men Deos',
        'Buckaroo Men Flores Black Formal Shoes',
        'Pitaraa Women Bronze Beaded Bracelet',
        
        'Colorbar Soft Touch Show Stopper Copper Lipstick 037',
        'Murcia Women Casual Brown Handbag',
        'John Players Men Navy Blue Shirt',
        
        'John Players Men Brown Shirt',
        'Gas Men Europa White Shoes',
        
        'Diva Women Embroided Green Kurta',
        'Rocky S Women White Handbag',
        'Kiara Women Teal Handbag',
        'Fossil Women Copper Chronograph Watch CH2589',
       
        'Peter England Men Formal Black Belt',
        'Catwalk Women Leather Brown Flats',
        'Maxima Ssteele Men Off White Watch',
        'W Women Printed Beige Kurta',
        'Scullers Men  Grey Waistcoat',
        'Nike Mens Incinerate MSL White Blue Shoe',
        'Puma Men Long Logo Black Bermuda',
        'Levis Men Boxer Maroon Brief',
        'John Miller Men Stripes White Red Shirts',
        'Baggit Women Hood Dabang Black Belt',
        'Maxima Women White Dial Watch',
        'Clarks Men Hang Work Leather Black Formal Shoes',
        'Vishudh Women Brown Kurta',
       
        'Arrow Men Black Formal Shoes',
        
        'Nike Women Purple Polo T-shirt',
        
        'Carrera Men Dial steel finish strap Silver Watches',
        'Wrangler Men Motor Rider Red T-Shirts',
        
        'Puma Men Scribble Black Tshirts',
        'CASIO EDIFICE Men Black Dial Chronograph Watch ED60',
        'French Connection Women Beige Handbag',
        'Timberland Men Black Casual Shoes',
       
        'Police Women Passion Perfume',
        
        'Do U Speak Green Men Blue Shorts',
        'ID Men Red Shoes',
        
        'Vans Men Khaki Shoes',
        'Indigo Nation Men Reversible Bling Pink Shirts',
        'Nike Women Black T-shirt',
        'ADIDAS Men Blue Sweatshirt',
        'Manchester United Men Solid Red Tshirt',
        'Rocia Women Black Flats',
        'Catwalk Women Leather Flats',
        'Mineral Women Green Top',
        'Crocs Dora Boots Pink Sandals',
        'Image Men Sunglasses',
        'Lotto Men XL Water Man Silver Slippers',
        'United Colors of Benetton Men Solid Pink Polo T-shirts',
        'Streetwear Ash Nail Polish # 31',
        'Reebok Men Black Possession Flip Flops',
        'Lucera Women Silver Pendant',
        'Maxima Men White Dial Analog Chronograph Watch',
        'Peter England Unisex Orange Sleeve Bag',
        
        'Tonga Women Maroon Top',
        'Femella Women Brown Scarf',
        'Just Natural Unisex Charcoal Rain Jacket',
        'Arrow Woman Women Blue Dress',
        'SDL by Sweet Dreams Women Green Printed Night Suit S11-3124',
        'DKNY Women Red Delicious Perfume',
        'Urban Yoga Women Blue Skirt With Leggings',


        /**
         * Add Products title here
         */

      ]); // assuming { categories: ["A", "B", "C"] }
      setSelectedCategory('Turtle Check Men Navy Blue Shirt'); // set default
    } catch (err) {
      console.error('Failed to fetch categories', err);
    }
  };

  // Fetch images for selected category
  const fetchImages = async (category) => {
    setLoading(true);
    try {
        console.log(`http://127.0.0.1:5000/recommend?product_name=${category}`)
      const res = await fetch(`http://127.0.0.1:5000/recommend?product_name=${category}` , {method : 'POST'});
      const data = await res.json();
      console.log(data.success);
      setImages(data.success); // assuming { images: [url1, url2, ...] }
    } catch (err) {
      console.error('Failed to fetch products', err);
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

//   Fetch categories once on load
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch images whenever category changes
  useEffect(() => {
    if (selectedCategory) fetchImages(selectedCategory);
  }, [selectedCategory]);

    // Handle Add to Cart
    const handleAddToCart = (price , image) => {        // Calculate discounted price
        var name = selectedCategory 
        navigate("/payment", {
          state: {
            product: {name , price: price, image }, // Pass discounted price
          },
        });
      };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Product Recommendations</h2>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={styles.dropdown}
      >
        {categories.length > 0 ? (
          categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))
        ) : (
          <option>Loading...</option>
        )}
      </select>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div style={styles.grid}>
          {images.length > 0 ? (
            images.map((img, idx) => (
              <div key={idx} style={styles.card}>
                <img src={img.url} alt={`product-${idx}`} style={styles.image} />
                <button className='color'  onClick={()=>{
                    handleAddToCart(img.price ,img.url)
                }} >Add to Cart</button>
              </div>
            ))
          ) : (
            <p>No products found for selected category.</p>
          )}
        </div>
      )}
    </div>
  );
};


const styles = {
  
  container: {
    padding: '40px 20px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden',
    // Animated gradient background
    background: 'linear-gradient(45deg, #ff3366, #ff6b6b, #ffa502, #feca57, #1dd1a1, #00d2d3, #54a0ff, #5f27cd, #ff3366)',
    backgroundSize: '400% 400%',
    animation: '$gradientBG 15s ease infinite',
  },
  
  
  heading: {
    textAlign: 'center',
    fontSize: '2.5rem',
    color: '#fff',
    marginBottom: '30px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
    animation: '$fadeIn 1s ease-out',
  },
  dropdown: {
    display: 'block',
    margin: '0 auto 30px auto',
    padding: '12px 15px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.9)',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
    '&:hover': {
      borderColor: 'rgba(255,255,255,0.6)',
      boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
    },
    '&:focus': {
      outline: 'none',
      borderColor: '#54a0ff',
      boxShadow: '0 0 0 3px rgba(84, 160, 255, 0.3)',
    },
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '30px',
    animation: '$slideUp 0.8s ease-out',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    textAlign: 'center',
    paddingBottom: '20px',
    '&:hover': {
      transform: 'translateY(-10px)',
      boxShadow: '0 12px 25px rgba(0, 0, 0, 0.2)',
    },
  },
  image: {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    borderTopLeftRadius: '16px',
    borderTopRightRadius: '16px',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'scale(1.03)',
    },
  },
  button: {
    marginTop: '15px',
    padding: '12px 24px',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '8px',
    background: 'linear-gradient(135deg, #ff6b6b, #ff8e8e)',
    color: '#fff',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 8px rgba(255, 107, 107, 0.3)',
    '&:hover': {
      background: 'linear-gradient(135deg, #ff5252, #ff7676)',
      transform: 'translateY(-2px)',
      boxShadow: '0 6px 12px rgba(255, 107, 107, 0.4)',
    },
    '&:active': {
      transform: 'translateY(0)',
    },
  },
  // Keyframes for animations
  '@keyframes gradientBG': {
    '0%': {
      backgroundPosition: '0% 50%',
    },
    '50%': {
      backgroundPosition: '100% 50%',
    },
    '100%': {
      backgroundPosition: '0% 50%',
    },
  },
  '@keyframes fadeIn': {
    from: {
      opacity: 0,
      transform: 'translateY(-20px)',
    },
    to: {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
  '@keyframes slideUp': {
    from: {
      opacity: 0,
      transform: 'translateY(30px)',
    },
    to: {
      opacity: 1,
      transform: 'translateY(0)',
    },
  },
};
// Apply these two enhancements inside your map logic for each card:



export default Recommendation;
