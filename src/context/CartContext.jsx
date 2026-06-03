import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const isInCart = (id) => cart.some((prod) => prod.id === id);

  const addItem = (item, qty) => {
    if (isInCart(item.id)) {
      setCart(
        cart.map((prod) =>
          prod.id === item.id
            ? { ...prod, quantity: prod.quantity + qty }
            : prod
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: qty }]);
    }
  };

  const clear = () => setCart([]);

  const removeItem = (id) => {
    setCart(cart.filter((prod) => prod.id !== id));
  };

  const total = () => {
    return cart.reduce((acc, prod) => acc + prod.quantity * prod.price, 0);
  };

  const totalQuantity = () => {
    return cart.reduce((acc, prod) => acc + prod.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{ cart, addItem, clear, removeItem, isInCart, total, totalQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};
