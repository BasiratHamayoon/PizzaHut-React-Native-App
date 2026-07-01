import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item, quantity = 1, selectedSize = 'Medium', selectedToppings = []) => {
    const existingIndex = cartItems.findIndex(
      (ci) => ci.id === item.id && ci.selectedSize === selectedSize && JSON.stringify(ci.selectedToppings) === JSON.stringify(selectedToppings)
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += quantity;
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { ...item, quantity, selectedSize, selectedToppings, cartId: Date.now().toString() }]);
    }
  };

  const removeFromCart = (cartId) => {
    setCartItems(cartItems.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartId);
      return;
    }
    setCartItems(cartItems.map((item) => (item.cartId === cartId ? { ...item, quantity: newQuantity } : item)));
  };

  const clearCart = () => setCartItems([]);

  const getItemPrice = (item) => {
    let base = item.price;
    let sizeMultiplier = 1;
    if (item.selectedSize === 'Small') sizeMultiplier = 0.8;
    if (item.selectedSize === 'Large') sizeMultiplier = 1.3;
    if (item.selectedSize === 'Extra Large') sizeMultiplier = 1.5;
    if (item.selectedSize === '12 Pcs') sizeMultiplier = 1.8;
    if (item.selectedSize === '18 Pcs') sizeMultiplier = 2.5;
    if (item.selectedSize === '1.5L') sizeMultiplier = 1.5;
    if (item.selectedSize === '2L') sizeMultiplier = 2;
    base *= sizeMultiplier;
    base += (item.selectedToppings?.length || 0) * 1.5;
    return base * item.quantity;
  };

  const getSubtotal = () => cartItems.reduce((sum, item) => sum + getItemPrice(item), 0);
  const getDeliveryFee = () => (getSubtotal() > 25 ? 0 : 3.99);
  const getTax = () => getSubtotal() * 0.08;
  const getTotal = () => getSubtotal() + getDeliveryFee() + getTax();
  const getCartCount = () => cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems, addToCart, removeFromCart, updateQuantity, clearCart,
        getItemPrice, getSubtotal, getDeliveryFee, getTax, getTotal, getCartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);