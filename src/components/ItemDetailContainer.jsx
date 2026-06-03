import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getOneProduct } from "../mock/asyncData.js";
import ItemDetail from "./ItemDetail.jsx";
import Loader from "./Loader.jsx";

const ItemDetailContainer = () => {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    setError(null);

    getOneProduct(id)
      .then((res) => setDetail(res))
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <Loader text="Cargando detalle..." />;
  }

  if (error) {
    return (
      <main className="page-container">
        <h1>{error}</h1>
      </main>
    );
  }

  return <ItemDetail detail={detail} />;
};

export default ItemDetailContainer;
