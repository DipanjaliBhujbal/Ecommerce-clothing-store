import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProductView from "./ProductView";

const User = ({ user, setUser, setCart }) => {
  const payment = {
    1: "Visa",
    2: "Master Card",
    3: "American Express",
  };

  const history = useNavigate();
  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState("date-desc"); // default: newest first

  const handleOut = () => {
    history("/");
    setUser(null);
    setCart([]);
  };

  const handleHome = () => {
    // just navigate, keep user + cart
    history("/");
  };

  useEffect(() => {
    if (!user) return;
    fetch(
      "https://tasteful-soda-production.up.railway.app/api/orders/user/" +
        user.id
    )
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      });
  }, [user]);

  if (!user) return null;

  // sort logic
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "id-asc":
        return a.id - b.id;
      case "id-desc":
        return b.id - a.id;
      case "date-asc":
        return new Date(a.date) - new Date(b.date);
      case "date-desc":
      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  return (
    <div style={{ backgroundColor: '#f7fafc', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* HEADER CARD */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '24px',
          marginBottom: '24px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#319795',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold'
              }}>
                {user.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'}
              </div>
              <div>
                <div style={{ fontSize: '14px', color: '#718096' }}>
                  Logged in as
                </div>
                <div style={{ fontSize: '18px', fontWeight: '600', color: '#319795' }}>
                  {user.firstName}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                style={{
                  border: '1px solid #319795',
                  backgroundColor: 'transparent',
                  color: '#319795',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onClick={handleHome}
              >
                Home
              </button>
              <button
                style={{
                  backgroundColor: '#319795',
                  color: 'white',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onClick={handleOut}
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* ORDERS CARD */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
          padding: '24px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', margin: '0' }}>Orders</h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '14px', color: '#718096' }}>
                {sortedProducts.length} order
                {sortedProducts.length !== 1 ? "s" : ""}
              </span>
              <select
                style={{
                  fontSize: '14px',
                  width: '220px',
                  padding: '4px 8px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '4px'
                }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date-desc">Date – Newest first</option>
                <option value="date-asc">Date – Oldest first</option>
                <option value="id-asc">Order ID – Low to High</option>
                <option value="id-desc">Order ID – High to Low</option>
              </select>
            </div>
          </div>

          <div style={{
            width: '100%',
            maxHeight: '70vh',
            overflowY: 'auto',
            overflowX: 'auto'
          }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '14px'
            }}>
              <caption style={{
                captionSide: 'bottom',
                padding: '8px',
                fontSize: '14px',
                color: '#718096'
              }}>
                Summary Of Orders Placed
              </caption>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <th style={{
                    padding: '12px 8px',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#4a5568',
                    borderBottom: '1px solid #e2e8f0'
                  }}>ORDER ID</th>
                  <th style={{
                    padding: '12px 8px',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#4a5568',
                    borderBottom: '1px solid #e2e8f0'
                  }}>PRODUCTS</th>
                  <th style={{
                    padding: '12px 8px',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#4a5568',
                    borderBottom: '1px solid #e2e8f0'
                  }}>DATE</th>
                  <th style={{
                    padding: '12px 8px',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#4a5568',
                    borderBottom: '1px solid #e2e8f0'
                  }}>SHIPPING ADDRESS</th>
                  <th style={{
                    padding: '12px 8px',
                    textAlign: 'left',
                    fontWeight: '600',
                    color: '#4a5568',
                    borderBottom: '1px solid #e2e8f0'
                  }}>METHOD OF PAYMENT</th>
                </tr>
              </thead>
              <tbody>
                {sortedProducts.map((product) => (
                  <tr key={product.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                      {product.id}
                    </td>
                    <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                      <ProductView id={product.id} />
                    </td>
                    <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                      {product.date}
                    </td>
                    <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                      {product.shippingAddress}
                    </td>
                    <td style={{ padding: '12px 8px', verticalAlign: 'top' }}>
                      {payment[product.methodOfPayment]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
