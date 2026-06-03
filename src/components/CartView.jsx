import { useContext } from "react";
import { Link } from "react-router";
import { CartContext } from "../context/CartContext.jsx";
import "../css/cart.css";

const CartView = () => {
  const { cart, clear, removeItem, total } = useContext(CartContext);

  return (
    <main className="page-container">
      <section className="cart-card">
        <h1>Tu carrito</h1>

        <div className="cart-list">
          {cart.map((compra) => (
            <div key={compra.id} className="cart-row">
              <img src={compra.img} alt={compra.name} />
              <div>
                <h2>{compra.name}</h2>
                <p>Cantidad: {compra.quantity}</p>
              </div>
              <p>$ {compra.price.toLocaleString("es-AR")}</p>
              <p>
                Subtotal: ${" "}
                {(compra.quantity * compra.price).toLocaleString("es-AR")}
              </p>
              <button className="btn-remove" onClick={() => removeItem(compra.id)}>
                x
              </button>
            </div>
          ))}
        </div>

        <div className="cart-footer">
          <strong>Total a pagar: $ {total().toLocaleString("es-AR")}</strong>
          <div className="cart-actions">
            <button className="btn-secondary" onClick={clear}>
              Vaciar carrito
            </button>
            <Link className="btn-product" to="/checkout">
              Terminar compra
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CartView;
