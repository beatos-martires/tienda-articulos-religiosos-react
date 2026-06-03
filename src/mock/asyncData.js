import productImg from "../assets/tiendareligiosa.png";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { db } from "../service/firebase.jsx";


const products = [
  {
    //id: "1"
    name: "Rosario de madera",
    category: "rosarios",
    price: 3500,
    stock: 12,
    img: "https://acdn-us.mitiendanube.com/stores/830/960/products/nasino-1-1-rosario11-9571283ce4d15392f616132513849110-1024-1024.webp",
    description:
      "Rosario artesanal de madera, ideal para la oración personal y para regalar en comuniones o confirmaciones.",
  },
  {
    //id: "2",
    name: "Rosario perlado",
    category: "rosarios",
    price: 4200,
    stock: 8,
    img: "https://acdn-us.mitiendanube.com/stores/002/104/231/products/rosario-bibbiano-21-b3885492fab2b35c2b16304253729176-1024-1024.webp",
    description:
      "Rosario con cuentas perladas y crucifijo metálico. Presentación sencilla y elegante.",
  },
  {
    //id: "3",
    name: "Biblia familiar",
    category: "biblias",
    price: 18500,
    stock: 5,
    img: "https://images.cdn1.buscalibre.com/fit-in/360x360/54/f7/54f70183316b873b008f94c56bbbef44.jpg",
    description:
      "Biblia de tamaño familiar, pensada para la lectura en casa y los momentos de oración compartida.",
  },
  {
    //id: "4",
    name: "Nuevo Testamento",
    category: "biblias",
    price: 6500,
    stock: 15,
    img: "https://www.panem.cl/wp-content/uploads/2022/12/Nuevo-Testamento-Tradicional-Panem.cl-2.png",
    description:
      "Edición práctica del Nuevo Testamento, cómoda para llevar y usar en encuentros de catequesis.",
  },
  {
    //id: "5",
    name: "Imagen del Sagrado Corazón",
    category: "imagenes",
    price: 9800,
    stock: 6,
    img: "https://http2.mlstatic.com/D_NQ_NP_2X_840933-CBT76139666745_052024-F.webp",
    description:
      "Imagen religiosa del Sagrado Corazón de Jesús para el hogar, capilla o espacio de oración.",
  },
  {
    //id: "6",
    name: "Imagen de la Virgen del Valle",
    category: "imagenes",
    price: 10500,
    stock: 4,
    img: "https://www.depetris-santeria.com.ar/wp-content/uploads/2016/05/Valle-22-2-800x800.jpg",
    description:
      "Imagen de Nuestra Señora del Valle, patrona querida por muchas comunidades del norte argentino.",
  },
  {
    //id: "7",
    name: "Cruz de pared",
    category: "cruces",
    price: 7200,
    stock: 10,
    img: "https://propagadorcristiano.com.ar/wp-content/uploads/2018/12/10203021.jpg",
    description:
      "Cruz de pared en tono madera, apta para dormitorios, salas o espacios comunitarios.",
  },
  {
    //id: "8",
    name: "Crucifijo de mesa",
    category: "cruces",
    price: 5900,
    stock: 9,
    img: "https://propagadorcristiano.com.ar/wp-content/uploads/2019/12/CC-MD-059_-_Crucifijo_de_madera_con_base_y_cristo_de_metal_26cm_-_frente.jpg",
    description:
      "Crucifijo pequeño para escritorio, mesa de luz o rincón de oración familiar.",
  },
  {
    //id: "9",
    name: "Vela votiva",
    category: "velas",
    price: 1800,
    stock: 30,
    img: "https://i.etsystatic.com/32441578/r/il/b79d82/6262228307/il_340x270.6262228307_9w1l.jpg",
    description:
      "Vela votiva para oración, novenas y celebraciones comunitarias.",
  },
  {
   // id: "10",
    name: "Estampas surtidas",
    category: "estampas",
    price: 1200,
    stock: 50,
    img: "https://dcdn-us.mitiendanube.com/stores/005/005/626/products/texto-del-parrafo-89-98464c356a276b5eb217584847804321-1024-1024.webp",
    description:
      "Pack de estampas religiosas surtidas, útil para catequesis, bendiciones y visitas pastorales.",
  },
];

export const getProducts = async () => {
  const productsCollection = collection(db, "articulos");
  const snapshot = await getDocs(productsCollection);

  const products = snapshot.docs.map((documento) => {
    return {
      id: documento.id,
      ...documento.data(),
    };
  });

  return products;
};

export const getOneProduct = async (id) => {
  const productRef = doc(db, "articulos", id);
  const snapshot = await getDoc(productRef);

  if (snapshot.exists()) {
    return {
      id: snapshot.id,
      ...snapshot.data(),
    };
  }

  throw new Error("Producto no encontrado");
};

export default products;
