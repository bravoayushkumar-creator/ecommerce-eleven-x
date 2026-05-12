import React, { useEffect, useState } from 'react';
import API from '../api';
import { useCart } from '../context/CartContext';
import '../styles/Products.css';

function Products() {
  const [products, setProducts]   = useState([]);
  const [search, setSearch]       = useState('');
  const [category, setCategory]   = useState('');
  const [loading, setLoading]     = useState(true);
  const [message, setMessage]     = useState('');
  const { addToCart }             = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!search.trim()) { fetchProducts(); return; }
    try {
      const res = await API.get(`/products/search?keyword=${search}`);
      setProducts(res.data);
    } catch (err) { console.error(err); }
  };

  const handleCategoryFilter = async (cat) => {
    setCategory(cat);
    if (!cat) { fetchProducts(); return; }
    try {
      const res = await API.get(`/products/category/${cat}`);
      setProducts(res.data);
    } catch (err) { console.error(err); }
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    setMessage(`"${product.name}" added to cart!`);
    setTimeout(() => setMessage(''), 2000);
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="products-page">
      <h2>Our Products</h2>

      {message && <div className="toast">{message}</div>}

      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch} className="btn-search">Search</button>

        <select value={category} onChange={e => handleCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
          <option value="Home">Home</option>
          <option value="Sports">Sports</option>
        </select>
      </div>

      {products.length === 0 ? (
        <p className="no-products">No products found.</p>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <div className="product-card" key={product.id}>
              <div className="product-category">{product.category}</div>
              <h3>{product.name}</h3>
              <p className="product-desc">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">₹{parseFloat(product.price).toFixed(2)}</span>
                <span className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>
              <button
                className="btn-add-cart"
                onClick={() => handleAddToCart(product)}
                disabled={product.stock === 0}
              >
                {product.stock > 0 ? 'Add to Cart' : 'Unavailable'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
