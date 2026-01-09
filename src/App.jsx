import { useState, useEffect } from 'react';
import inventory from './productList';
import Navbar from "./navbar";
import './style.css';


import logoImage from './image/logo.png'; 
import veggieImg from './image/veggies.jpg';
import fruitImg from './image/fruits.jpg';
import grainImg from './image/grains.jpg';
import cannedImg from './image/canned.jpg';
import eggsImg from './image/eggs.jpg';
import meatImg from './image/meat.jpg';
import breadsImg from './image/breads.jpg';
import pastaImg from './image/pastas.jpg';

function App() {

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [deliveryStatus, setDeliveryStatus] = useState(0);

  
  useEffect(() => {
    if (isTracking) {
      const t1 = setTimeout(() => setDeliveryStatus(1), 5000);
      const t2 = setTimeout(() => setDeliveryStatus(2), 12000);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
    setDeliveryStatus(0);
  }, [isTracking]);

  
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === productId);
      if (existing.quantity > 1) return prev.map(i => i.id === productId ? { ...i, quantity: i.quantity - 1 } : i);
      return prev.filter(i => i.id !== productId);
    });
  };

  const getQuantity = (id) => cart.find(i => i.id === id)?.quantity || 0;
  const getGlobalSearchResults = () => {
  if (!searchTerm) return [];
  let results = [];
  
  
  Object.keys(inventory).forEach(category => {
    
    
    inventory[category].forEach(item => {
      const searchLower = searchTerm.toLowerCase();
      const itemNameLower = item.name.toLowerCase();
      const categoryLower = category.toLowerCase();

      
      if (itemNameLower.includes(searchLower) || categoryLower.includes(searchLower)) {
        results.push({ ...item, category });
      }
    });
  });

  
  return results
    .filter((value, index, self) => self.findIndex(t => t.id === value.id) === index)
    .sort((a, b) => a.name.localeCompare(b.name));
};

  

  const categories = [
    { name: "Veggies", img: veggieImg },
    { name: "Fruits", img: fruitImg },
    { name: "Grains", img: grainImg },
    { name: "Breads", img: breadsImg },
    { name: "Pasta", img: pastaImg },
    { name: "Canned Food", img: cannedImg },
    { name: "Eggs", img: eggsImg },
    { name: "Meat & Fish", img: meatImg }
  ];

  return (
    <div className="App">
      <Navbar
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onSearchChange={setSearchTerm}
        toggleCart={() => { 
          setIsCartOpen(!isCartOpen); 
          setIsTracking(false); 
          setSelectedCategory(null); 
          setSearchTerm("");
        }}
        goHome={() => { 
          setIsCartOpen(false); 
          setIsTracking(false); 
          setSelectedCategory(null); 
          setSearchTerm("");
        }}
      />

      <main className="container">
       
        {isTracking ? (
          <div className="tracking-screen">
            <h1>Order Status</h1>
            <p className="delivery-estimate">{deliveryStatus === 2 ? "Rider is nearby!" : "Arriving in 25-35 mins"}</p>
            <div className="id-badge">
              <span className="id-label">ORDER ID</span>
              <span className="id-number" onClick={() => { navigator.clipboard.writeText(orderId); alert("Copied!"); }}>#{orderId}</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: deliveryStatus === 0 ? '20%' : deliveryStatus === 1 ? '60%' : '100%' }}></div>
            </div>
            <button className="back-btn" onClick={() => { setIsTracking(false); setCart([]); }}>Place New Order</button>
          </div>
        ) : isCartOpen ? (
          
          <div className="cart-page">
            <h2>Your Shopping List</h2>
            {cart.map(item => (
              <div key={item.id} className="cart-item-row">
                <span>{item.name} x{item.quantity}</span>
                <span>{item.price * item.quantity} kr</span>
              </div>
            ))}
            <div className="cart-summary">
              <h3>Total: {cart.reduce((s, i) => s + (i.price * i.quantity), 0)} kr</h3>
              <button className="checkout-btn" onClick={() => { setOrderId(Math.floor(Math.random() * 900000) + 100000); setIsTracking(true); setIsCartOpen(false); }}>Checkout & Track</button>
            </div>
          </div>
        ) : searchTerm ? (
         
          <div className="search-results-page">
            <h2>Search Results for "{searchTerm}"</h2>
            <div className="product-list">
              {getGlobalSearchResults().length > 0 ? (
                getGlobalSearchResults().map(p => (
                  <div key={p.id} className="product-row">
                    <div className="p-info">
                      <strong>{p.name}</strong>
                      <small style={{display: 'block', color: '#888'}}>In {p.category}</small>
                      <span>{p.price} kr</span>
                    </div>
                    <div className="qty-controls">
                      {getQuantity(p.id) > 0 ? (
                        <>
                          <button onClick={() => removeFromCart(p.id)}>-</button>
                          <span>{getQuantity(p.id)}</span>
                          <button onClick={() => addToCart(p)}>+</button>
                        </>
                      ) : (
                        <button className="add-btn" onClick={() => addToCart(p)}>ADD</button>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-items">
                  <p>No items found for "{searchTerm}".</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          
          <div className="category-grid">
            {categories.map((cat, idx) => (
              <div className="category-card" key={idx} onClick={() => setSelectedCategory(cat.name)}>
                <img src={cat.img} alt={cat.name} className="category-icon" />
                <p>{cat.name}</p>
              </div>
            ))}
          </div>
        )}

       
        {selectedCategory && (
          <div className="modal-backdrop" onClick={() => setSelectedCategory(null)}>
            <div className="selection-area" onClick={(e) => e.stopPropagation()}>
              <div className="selection-header">
                <h3>{selectedCategory}</h3>
                <button className="close-btn" onClick={() => setSelectedCategory(null)}>&times;</button>
              </div>
              <div className="product-list">
                {inventory[selectedCategory].map(p => (
                  <div key={p.id} className="product-row">
                    <div className="p-info">
                      <strong>{p.name}</strong>
                      <span>{p.price} kr</span>
                    </div>
                    <div className="qty-controls">
                      {getQuantity(p.id) > 0 ? (
                        <>
                          <button onClick={() => removeFromCart(p.id)}>-</button>
                          <span>{getQuantity(p.id)}</span>
                          <button onClick={() => addToCart(p)}>+</button>
                        </>
                      ) : (
                        <button className="add-btn" onClick={() => addToCart(p)}>ADD</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;