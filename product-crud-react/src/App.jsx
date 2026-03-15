import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Menu from "./components/Menu";
import Products from "./pages/Products";
import ProductForm from "./pages/ProductForm";
import About from "./pages/About";

function App() {

  const [products, setProducts] = useState([]);

  return (
    <BrowserRouter>

      <Menu />

      <Routes>

        <Route
          path="/"
          element={<Products products={products} setProducts={setProducts} />}
        />

        <Route
          path="/create"
          element={<ProductForm products={products} setProducts={setProducts} />}
        />

        <Route
          path="/edit/:id"
          element={<ProductForm products={products} setProducts={setProducts} />}
        />

        <Route path="/about" element={<About />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;