
import { ToastContainer, toast,Bounce } from 'react-toastify';
import { createContext, useContext, useState, useMemo } from 'react';
import { initialProducts } from '../data/product';

const ContextCart = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const products = initialProducts;

  const addToCart = (product) => {
    toast.success('🦄 Item added to cart!', {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId, removeAll = false) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === productId);

      if (!existingProduct) return prevCart;
      if (removeAll || existingProduct.quantity === 1) {
        return prevCart.filter((item) => item.id !== productId);
      } else {
        return prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
    });
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);

  console.log('Cart State:', cart);

  return (
    <>
      <ContextCart.Provider value={{ products, cart, addToCart, removeFromCart, clearCart, cartCount, cartTotal }}>
        {children}
      </ContextCart.Provider>
    </>
  );
}

export const useCart = () => useContext(ContextCart);