import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProducts } from "../mock/asyncData.js";
import ItemList from "./ItemList.jsx";
import Loader from "./Loader.jsx";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../service/firebase.jsx";
import { getDocs, query } from "firebase/firestore";
import products from "../mock/asyncData.js"

const ItemListContainer = ({ greeting }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { type } = useParams();

  //Firebase

    useEffect (()=> {
      setLoading (true)
      //Conexion con nuestra coleccion
      const prodColl = type ? query(collection(db, "articulos"), where("category", "==", type)) : collection (db, "articulos")
      //Datos
      getDocs(prodColl)
      .then((res)=> {
        const list = res.docs.map ((doc)=> {
          return {
            id:doc.id,
            ...doc.data()
          }
        })
        setData(list)
      })
      .catch ((error)=> console.log(error))
      .finally (()=> setLoading (false))
    }, [type])
  
  
  
  //useEffect(() => {
    //setLoading(true);

    //getProducts()
     // .then((res) => {
      //  if (type) {
      //    setData(res.filter((prod) => prod.category === type));
      //  } else {
      //    setData(res);
      //  }
     // })
     // .catch((error) => console.log(error))
     // .finally(() => setLoading(false));
 // }, [type]);

 //BORAR
 //const subirData = ()=>{
  //console.log ("subiendo data...")
  //const colSubir = collection (db, "articulos")
  //products.map((prod)=> addDoc(colSubir, prod))
 //}

  return (
    <main className="page-container">
      {loading ? (
        <Loader text={type ? "Cargando categoría..." : "Cargando productos..."} />
      ) : (
        <>
          <section className="hero-store">
            <p className="eyebrow">Tienda online</p>
            <h1>
              {greeting}
              {type && <span className="category-title">{type}</span>}
            </h1>
            <p>
              Seleccioná un producto y agregalo al carrito.
            </p>
          </section>

          <ItemList data={data} />
        </>
      )}
    </main>

  );
};

export default ItemListContainer;
