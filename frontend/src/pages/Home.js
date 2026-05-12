import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>Discover amazing products at unbeatable prices.</p>
        <Link to="/products" className="btn-primary">Shop Now</Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <span>📦</span>
          <h3>Wide Selection</h3>
          <p>Browse hundreds of products across all categories.</p>
        </div>
        <div className="feature-card">
          <span>🚚</span>
          <h3>Fast Delivery</h3>
          <p>Get your orders delivered quickly and safely.</p>
        </div>
        <div className="feature-card">
          <span>🔒</span>
          <h3>Secure Checkout</h3>
          <p>Your data and payments are always protected.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
