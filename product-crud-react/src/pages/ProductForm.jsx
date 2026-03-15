import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductForm({ products, setProducts }) {

  const navigate = useNavigate();
  const { id } = useParams();

  const editing = id !== undefined;

  const [name, setName] = useState(editing ? products[id].name : "");
  const [price, setPrice] = useState(editing ? products[id].price : "");
  const [category, setCategory] = useState(editing ? products[id].category : "");

  function handleSave() {

    const product = { name, price, category };

    if (editing) {
      const updated = [...products];
      updated[id] = product;
      setProducts(updated);
    } else {
      setProducts([...products, product]);
    }

    navigate("/");
  }

  return (
    <div>

      <h1>{editing ? "Editar Produto" : "Criar Produto"}</h1>

      <input
        placeholder="Nome"
        data-testid="product-name-input"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Preço"
        data-testid="product-price-input"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        placeholder="Categoria"
        data-testid="product-category-input"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button
        data-testid="save-product-button"
        onClick={handleSave}
      >
        Salvar
      </button>

      <button
        data-testid="cancel-product-button"
        onClick={() => navigate("/")}
      >
        Cancelar
      </button>

    </div>
  );
}