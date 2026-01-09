import React from 'react';
import logoImage from './image/logo.png'; 
import './style.css';

function Navbar({ cartCount, toggleCart, goHome,onSearchChange }) {
  return (
    <nav className="navbar">
      
      <div className="nav-brand" onClick={goHome}>
        <img src={logoImage} alt="Logo" className="nav-logo-img" />       
       </div>
       <div className="nav-search-container">
        <span classname="search-icon">🔍</span>
        <input 
        type="text"
        placeholder="search items...."
        classname="nav-search-input"
        onChange={(e)=>onSearchChange(e.target.value)}
        />
        </div>  
          <span classname="tagline">All under one roof! We deliver.</span>
        <div className="nav-cart" onClick={toggleCart}>
        <span className="cart-emoji">🛒</span>
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </div>
    </nav>
        
           
      
  );
}

export default Navbar;