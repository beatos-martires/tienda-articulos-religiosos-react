import { useContext, useState } from "react";
import { Link } from "react-router";
import ItemCount from "./ItemCount.jsx";
import { CartContext } from "../context/CartContext.jsx";
import "../css/products.css";

const ItemDetail = ({ detail }) => {
  const { addItem } = useContext(CartContext);
  const [purchase, setPurchase] = useState(false);

  const onAdd = (cantidad) => {
    addItem(detail, cantidad);
    setPurchase(true);
  };

  return (
    <main className="page-container">
      <section className="detail-card">
        <img className="detail-img" src={detail.img} alt={detail.name} />

        <div className="detail-info">
          <span className="product-category">{detail.category}</span>
          <h1>{detail.name}</h1>
          <p>{detail.description}</p>
          <p className="product-price">$ {detail.price.toLocaleString("es-AR")}</p>
          <p>Stock disponible: {detail.stock} unidades</p>

          {purchase ? (
            <div className="detail-actions">
              <Link className="btn-secondary" to="/articles">
                Seguir comprando
              </Link>
              <Link className="btn-product" to="/cart">
                Ir al carrito
              </Link>
            </div>
          ) : (
            <ItemCount stock={detail.stock} onAdd={onAdd} />
          )}
        </div>
      </section>
    </main>
  );
};

export default ItemDetail;
