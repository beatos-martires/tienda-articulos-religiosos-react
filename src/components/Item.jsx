import { Link } from "react-router";

const Item = ({ producto }) => {
  return (
    <article className="product-card">
      <img className="product-img" src={producto.img} alt={producto.name} />

      <div className="product-body">
        <span className="product-category">{producto.category}</span>
        <h2>{producto.name}</h2>
        <p className="product-price">$ {producto.price.toLocaleString("es-AR")}</p>
        <Link className="btn-product" to={`/item/${producto.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  );
};

export default Item;
