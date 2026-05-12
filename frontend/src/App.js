import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import CartPage from './pages/CartPage';
import Orders from './pages/Orders';
import './styles/App.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/"         element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart"     element={<CartPage />} />
            <Route path="/orders"   element={<Orders />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
