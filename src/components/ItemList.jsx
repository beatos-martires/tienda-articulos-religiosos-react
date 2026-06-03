import Item from "./Item.jsx";
import "../css/products.css";

const ItemList = ({ data }) => {
  return (
    <section className="products-grid">
      {data.map((producto) => (
        <Item key={producto.id} producto={producto} />
      ))}
    </section>
  );
};

export default ItemList;
