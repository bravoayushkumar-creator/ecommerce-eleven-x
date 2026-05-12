import React, { useState } from 'react';
import API from '../api';
import '../styles/Orders.css';

function Orders() {
  const [email, setEmail]   = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchOrders = async () => {
    if (!email.trim()) return;
    setLoading(true);
    try {
      const res = await API.get(`/orders/customer/${email}`);
      setOrders(res.data);
      setSearched(true);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const statusColor = (status) => {
    const map = {
      PENDING:   '#f39c12',
      CONFIRMED: '#3498db',
      SHIPPED:   '#8e44ad',
      DELIVERED: '#27ae60',
      CANCELLED: '#e74c3c',
    };
    return map[status] || '#999';
  };

  return (
    <div className="orders-page">
      <h2>Track Your Orders</h2>

      <div className="order-search">
        <input
          type="email"
          placeholder="Enter your email to view orders"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && fetchOrders()}
        />
        <button onClick={fetchOrders} className="btn-search">
          {loading ? 'Searching...' : 'Find Orders'}
        </button>
      </div>

      {searched && orders.length === 0 && (
        <p className="no-orders">No orders found for this email.</p>
      )}

      <div className="orders-list">
        {orders.map(order => (
          <div className="order-card" key={order.id}>
            <div className="order-header">
              <div>
                <h4>Order #{order.id}</h4>
                <p>{order.customerName} &middot; {order.customerEmail}</p>
              </div>
              <span className="order-status" style={{ backgroundColor: statusColor(order.status) }}>
                {order.status}
              </span>
            </div>
            <div className="order-body">
              <p><strong>Total Amount:</strong> ₹{parseFloat(order.totalAmount).toFixed(2)}</p>
              <p><strong>Placed On:</strong> {new Date(order.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric'
              })}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;
