import React from 'react';
import { useCart } from '../contexts/CartContext';

// Simple test component to verify cart functionality
const CartTest = () => {
  const { 
    addToCart, 
    removeFromCart, 
    updateCartItem, 
    clearCart, 
    getTotalItems, 
    getTotal, 
    cart, 
    openCart 
  } = useCart();

  const testProduct = {
    id: 'test-1',
    name: 'Test Product',
    price: 1999,
    image: '/images/mens-formal-enhanced.svg',
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'White']
  };

  const handleTestAdd = () => {
    try {
      addToCart(testProduct, {
        quantity: 1,
        selectedSize: 'M',
        selectedColor: 'Black'
      });
      alert('Test product added to cart!');
      openCart();
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px' }}>
      <h3>Cart Functionality Test</h3>
      <p>Items in cart: {getTotalItems()}</p>
      <p>Total price: ${getTotal()}</p>
      <button onClick={handleTestAdd} style={{ marginRight: '10px' }}>
        Add Test Product
      </button>
      <button onClick={clearCart} style={{ marginRight: '10px' }}>
        Clear Cart
      </button>
      <button onClick={openCart}>
        Open Cart
      </button>
      
      <div style={{ marginTop: '20px' }}>
        <h4>Cart Contents:</h4>
        {cart.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          cart.map((item, index) => (
            <div key={index} style={{ marginBottom: '10px' }}>
              {item.name} - {item.quantity} x ${item.price} = ${item.price * item.quantity}
              <button 
                onClick={() => removeFromCart(item.cartItemId)}
                style={{ marginLeft: '10px' }}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CartTest;
