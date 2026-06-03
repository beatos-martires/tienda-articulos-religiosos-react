import { Link } from "react-router";

const EmptyCart = () => {
  return (
    <main className="page-container">
      <section className="empty-cart">
        <h1>Tu carrito está vacío</h1>
        <p>Agregá algún artículo religioso para continuar con la compra.</p>
        <Link className="btn-product" to="/articles">
          Ver productos
        </Link>
      </section>
    </main>
  );
};

export default EmptyCart;
