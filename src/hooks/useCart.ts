import { useState } from 'react';
import { CartItem, Coffee } from '../types/coffee';

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (coffee: Coffee) => {
    console.log('Adding to cart:', coffee.name);
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === coffee.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === coffee.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...coffee, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    console.log('Removing from cart, id:', id);
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    console.log('Updating quantity for id:', id, 'new quantity:', quantity);
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    console.log('Clearing cart');
    setCartItems([]);
  };

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    getTotalItems,
    clearCart
  };
};