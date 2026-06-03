import { useState } from "react";
import "../css/counter.css";

const ItemCount = ({ stock, onAdd }) => {
  const [count, setCount] = useState(1);

  const sumar = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const restar = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };

  const comprar = () => {
    onAdd(count);
  };

  return (
    <div className="counter-container">
      <div className="counter-controls">
        <button className="btn-counter" onClick={restar}>
          -
        </button>
        <span className="counter-value">{count}</span>
        <button className="btn-counter" onClick={sumar}>
          +
        </button>
      </div>

      <button className="btn-buy" onClick={comprar}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ItemCount;
