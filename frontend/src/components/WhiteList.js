import React, { useState, useMemo, useCallback, useEffect } from "react";
import { FixedSizeList as List } from "react-window";
import debounce from "lodash.debounce";
import StarRating from "./StarRating"; // Correct path for StarRating

// Whitelist Item Component (Memoized)
const WhitelistItem = React.memo(({ item, removeFromWhitelist, updateRating }) => {
  // Ensure price is a number
  const price = typeof item.price === "number" ? item.price : parseFloat(item.price) || 0;

  return (
    <div className="whitelist-item">
      <div className="item-details">
        <img src={item.image} alt={item.name} loading="lazy" className="item-image" />
        <h3>{item.name}</h3>
        <p>Price: ${price.toFixed(2)}</p> {/* Use the validated price */}
        <p>Quantity: {item.quantity}</p>
        <StarRating
          initialRating={item.rating}
          onRatingChange={(newRating) => updateRating(item.id, newRating)}
        />
      </div>
      <button className="remove-btn" onClick={() => removeFromWhitelist(item.id)}>
        Remove
      </button>
    </div>
  );
});

// Whitelist Component
const WhiteList = () => {
  const [whitelistItems, setWhitelistItems] = useState([]);

  // Load whitelist items from localStorage on component mount
  useEffect(() => {
    const savedWhitelist = JSON.parse(localStorage.getItem("whitelist")) || [];
    const formattedWhitelist = savedWhitelist.map((item) => ({
      ...item,
      price: parseFloat(item.price) || 0, // Convert price to number
    }));
    setWhitelistItems(formattedWhitelist);
  }, []);

  // State for search query
  const [searchQuery, setSearchQuery] = useState("");

  // State for sorting
  const [sortBy, setSortBy] = useState("name");

  // Debounced search handler
  const handleSearch = useCallback(
    debounce((query) => {
      setSearchQuery(query);
    }, 300),
    [] // Dependencies array (empty, as debounce function is stable)
  );

  // Filter and sort whitelist items
  const filteredAndSortedItems = useMemo(() => {
    const filtered = whitelistItems.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return filtered.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "quantity") return a.quantity - b.quantity;
      return 0;
    });
  }, [whitelistItems, searchQuery, sortBy]);

  // Remove item from whitelist
  const removeFromWhitelist = useCallback((id) => {
    setWhitelistItems((prevItems) => {
      const updatedItems = prevItems.filter((item) => item.id !== id); // Remove only the item with matching ID
      localStorage.setItem("whitelist", JSON.stringify(updatedItems));
      return updatedItems;
    });
  }, []); // Dependencies array (empty, as function is stable)

  // Update rating of an item
  const updateRating = useCallback((id, newRating) => {
    setWhitelistItems((prevItems) => {
      const updatedItems = prevItems.map((item) =>
        item.id === id ? { ...item, rating: newRating } : item
      );
      localStorage.setItem("whitelist", JSON.stringify(updatedItems));
      return updatedItems;
    });
  }, []); // Dependencies array (empty, as function is stable)

  // Virtualized list renderer
  const Row = ({ index, style }) => {
    const item = filteredAndSortedItems[index];
    return (
      <div style={style}>
        <WhitelistItem
          item={item}
          removeFromWhitelist={removeFromWhitelist}
          updateRating={updateRating}
        />
      </div>
    );
  };

  return (
    <div className="whitelist-section">
      <h1>Your Whitelist</h1>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search whitelist items..."
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {/* Sorting Options */}
      <div className="sorting-options">
        <label>Sort by:</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Name</option>
          <option value="price">Price</option>
          <option value="quantity">Quantity</option>
        </select>
      </div>

      {/* Virtualized Whitelist Items */}
      <div className="whitelist-container">
        {filteredAndSortedItems.length > 0 ? (
          <List
            height={400}
            width="100%"
            itemCount={filteredAndSortedItems.length}
            itemSize={150}
          >
            {Row}
          </List>
        ) : (
          <p className="whitelist-empty">No items found in your whitelist.</p>
        )}
      </div>
    </div>
  );
};

export default WhiteList;