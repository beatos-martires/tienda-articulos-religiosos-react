import { useContext } from "react";
import { Link } from "react-router";
import { CartContext } from "../context/CartContext.jsx";
import "../css/cartWidget.css";

const CartWidget = () => {
  const { totalQuantity } = useContext(CartContext);
  const quantity = totalQuantity();

  return (
    <Link to="/cart" className="cart-widget" aria-label="Ver carrito">
      <span className="cart-icon">🛒</span>
      {quantity > 0 && <span className="cart-number">{quantity}</span>}
    </Link>
  );
};

export default CartWidget;
