import { useContext, useState } from "react";
import { Link } from "react-router";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { CartContext } from "../context/CartContext.jsx";
import { db } from "../service/firebase.jsx";
import "../css/checkout.css"

const Checkout = () => {
  const [buyer, setBuyer] = useState({
    name: "",
    lastname: "",
    address: "",
    mail: "",
  });

  const [secondMail, setSecondMail] = useState("");
  const [errors, setErrors] = useState(null);
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);

  const { cart, total, totalConImp, clear } = useContext(CartContext);

  const buyerData = (e) => {
    setBuyer({
      ...buyer,
      [e.target.name]: e.target.value,
    });
  };

  const finalizar = async (e) => {
    e.preventDefault();

    if (
      !buyer.name ||
      !buyer.lastname ||
      !buyer.mail ||
      !buyer.address ||
      !secondMail
    ) {
      setErrors("Por favor complete todos sus datos");
      return;
    }

    if (buyer.mail !== secondMail) {
      setErrors("Los correos no coinciden");
      return;
    }

    if (cart.length === 0) {
      setErrors("El carrito está vacío");
      return;
    }

    setErrors(null);
    setLoading(true);

    const orden = {
      comprador: buyer,
      carrito: cart,
      total: total(),
      totalConImp: totalConImp(),
      fecha: serverTimestamp(),
    };

    try {
      const orderColl = collection(db, "orders");
      const res = await addDoc(orderColl, orden);

      clear();
      setOrderId(res.id);
    } catch (error) {
      console.log(error);
      setErrors("Ocurrió un error al finalizar la compra");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
  return (
    <main className="checkout-container">
      <section className="checkout-card checkout-success">
        <h1>Compra finalizada</h1>

        <p>Gracias por tu compra. Recibimos tu pedido correctamente.</p>

        <div className="order-box">
          <span>Número de orden</span>
          <strong>{orderId}</strong>
        </div>

        <Link to="/" className="checkout-link">
          Volver a la tienda
        </Link>
      </section>
    </main>
  );
}

return (
  <main className="checkout-container">
    <section className="checkout-card">
      <div className="checkout-header">
        <h1>Finalizar compra</h1>
        <p>Completá tus datos para confirmar el pedido.</p>
      </div>

      <form className="checkout-form" onSubmit={finalizar}>
        <div className="form-row">
          <div className="form-group">
            <label>Nombre</label>
            <input
              name="name"
              type="text"
              placeholder="Ingresa tu nombre"
              value={buyer.name}
              onChange={buyerData}
            />
          </div>

          <div className="form-group">
            <label>Apellido</label>
            <input
              name="lastname"
              type="text"
              placeholder="Ingresa tu apellido"
              value={buyer.lastname}
              onChange={buyerData}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Dirección</label>
          <input
            name="address"
            type="text"
            placeholder="Ingresa tu dirección"
            value={buyer.address}
            onChange={buyerData}
          />
        </div>

        <div className="form-group">
          <label>Correo electrónico</label>
          <input
            name="mail"
            type="email"
            placeholder="Ingresa tu correo"
            value={buyer.mail}
            onChange={buyerData}
          />
        </div>

        <div className="form-group">
          <label>Repetir correo electrónico</label>
          <input
            name="secondMail"
            type="email"
            placeholder="Repetí tu correo"
            value={secondMail}
            onChange={(e) => setSecondMail(e.target.value)}
          />
        </div>

        {errors && <p className="checkout-error">{errors}</p>}

        <div className="checkout-total">
          <span>Total a pagar</span>
          <strong>${total()},00</strong>
        </div>

        <button type="submit" className="checkout-button" disabled={loading}>
          {loading ? "Procesando compra..." : "Finalizar compra"}
        </button>
      </form>
    </section>
  </main>
  );
};

export default Checkout;