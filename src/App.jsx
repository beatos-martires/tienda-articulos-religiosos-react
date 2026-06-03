import { BrowserRouter, Routes, Route } from "react-router";

import NavBar from "./components/NavBar.jsx";
import ItemListContainer from "./components/ItemListContainer.jsx";
import ItemDetailContainer from "./components/ItemDetailContainer.jsx";
import CartContainer from "./components/CartContainer.jsx";
import Checkout from "./components/Checkout.jsx";
import Aboutus from "./pages/aboutus.jsx";
import Contact from "./pages/contact.jsx";

import { CartProvider } from "./context/CartContext.jsx";
import "./css/page.css";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <NavBar />

        <Routes>
          <Route
            path="/"
            element={
              <ItemListContainer greeting="Bienvenidos a nuestra tienda de artículos religiosos" />
            }
          />
          <Route
            path="/articles"
            element={<ItemListContainer greeting="Todos nuestros productos" />}
          />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<CartContainer />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
