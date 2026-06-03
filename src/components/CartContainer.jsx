import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import CartView from "./CartView.jsx";
import EmptyCart from "./EmptyCart.jsx";

const CartContainer = () => {
  const { cart } = useContext(CartContext);

  return cart.length > 0 ? <CartView /> : <EmptyCart />;
};

export default CartContainer;
