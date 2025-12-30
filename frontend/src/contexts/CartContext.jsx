import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Cart Context for managing shopping cart state
const CartContext = createContext();

// Initial cart state
const initialState = {
  items: [],
  loading: false,
  error: null,
  totalItems: 0,
  totalPrice: 0,
  isOpen: false
};

// Cart reducer function
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItemIndex = state.items.findIndex(
        item => item.id === action.payload.id && 
                item.selectedSize === action.payload.selectedSize &&
                item.selectedColor === action.payload.selectedColor
      );

      let newItems;
      if (existingItemIndex >= 0) {
        // Update quantity of existing item
        newItems = state.items.map((item, index) => {
          if (index === existingItemIndex) {
            return {
              ...item,
              quantity: item.quantity + action.payload.quantity
            };
          }
          return item;
        });
      } else {
        // Add new item
        newItems = [...state.items, action.payload];
      }

      return {
        ...state,
        items: newItems,
        totalItems: calculateTotalItems(newItems),
        totalPrice: calculateTotalPrice(newItems)
      };

    case 'REMOVE_FROM_CART':
      const filteredItems = state.items.filter(item => item.cartItemId !== action.payload);
      return {
        ...state,
        items: filteredItems,
        totalItems: calculateTotalItems(filteredItems),
        totalPrice: calculateTotalPrice(filteredItems)
      };

    case 'UPDATE_CART_ITEM':
      const updatedItems = state.items.map(item => {
        if (item.cartItemId === action.payload.cartItemId) {
          return {
            ...item,
            quantity: action.payload.quantity
          };
        }
        return item;
      });
      return {
        ...state,
        items: updatedItems,
        totalItems: calculateTotalItems(updatedItems),
        totalPrice: calculateTotalPrice(updatedItems)
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        totalItems: 0,
        totalPrice: 0
      };

    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      };

    case 'TOGGLE_CART':
      return {
        ...state,
        isOpen: !state.isOpen
      };

    case 'OPEN_CART':
      return {
        ...state,
        isOpen: true
      };

    case 'CLOSE_CART':
      return {
        ...state,
        isOpen: false
      };

    default:
      return state;
  }
};

// Helper functions
const calculateTotalItems = (items) => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

const calculateTotalPrice = (items) => {
  return items.reduce((total, item) => {
    const price = item.discountedPrice || item.price;
    return total + (price * item.quantity);
  }, 0);
};

// Cart Provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: 'SET_CART_ITEMS', payload: parsedCart });
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (state.items.length > 0) {
      localStorage.setItem('cart', JSON.stringify(state.items));
    } else {
      localStorage.removeItem('cart');
    }
  }, [state.items]);

  // Add to cart function
  const addToCart = (product, options = {}) => {
    const {
      quantity = 1,
      selectedSize,
      selectedColor,
      customizations = {}
    } = options;

    if (!selectedSize && product.sizes && product.sizes.length > 0) {
      throw new Error('Please select a size');
    }

    if (!selectedColor && product.colors && product.colors.length > 0) {
      throw new Error('Please select a color');
    }

    const cartItem = {
      ...product,
      cartItemId: `${product.id}-${selectedSize || 'default'}-${selectedColor || 'default'}-${Date.now()}`,
      quantity,
      selectedSize,
      selectedColor,
      customizations,
      addedAt: new Date().toISOString()
    };

    dispatch({ type: 'ADD_TO_CART', payload: cartItem });
    return cartItem;
  };

  // Remove from cart function
  const removeFromCart = (cartItemId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: cartItemId });
  };

  // Update cart item quantity
  const updateCartItem = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    dispatch({ type: 'UPDATE_CART_ITEM', payload: { cartItemId, quantity } });
  };

  // Clear cart function
  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  // Toggle cart sidebar
  const toggleCart = () => {
    dispatch({ type: 'TOGGLE_CART' });
  };

  // Open cart sidebar
  const openCart = () => {
    dispatch({ type: 'OPEN_CART' });
  };

  // Close cart sidebar
  const closeCart = () => {
    dispatch({ type: 'CLOSE_CART' });
  };

  // Get cart totals
  const getTotalItems = () => state.totalItems;
  const getTotal = () => state.totalPrice;

  // Check if product is in cart
  const isInCart = (productId, selectedSize, selectedColor) => {
    return state.items.some(item => 
      item.id === productId && 
      item.selectedSize === selectedSize &&
      item.selectedColor === selectedColor
    );
  };

  // Get item quantity in cart
  const getItemQuantity = (productId, selectedSize, selectedColor) => {
    const item = state.items.find(item => 
      item.id === productId && 
      item.selectedSize === selectedSize &&
      item.selectedColor === selectedColor
    );
    return item ? item.quantity : 0;
  };

  const value = {
    ...state,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    getTotalItems,
    getTotal,
    isInCart,
    getItemQuantity
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
