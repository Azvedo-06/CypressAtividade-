import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Products({ products, setProducts }) {

  const navigate = useNavigate();

  function handleDelete(index) {
    const updated = [...products];
    updated.splice(index, 1);
    setProducts(updated);
  }

  return (
    <div>

      <h1>Produtos</h1>

      <button
        data-testid="create-product-button"
        onClick={() => navigate("/create")}
      >
        Criar Produto
      </button>

      <table>

        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Categoria</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p, index) => (
            <tr key={index} data-testid="product-row">

              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.category}</td>

              <td>

                <button
                  data-testid="edit-product-button"
                  onClick={() => navigate(`/edit/${index}`)}
                >
                  Editar
                </button>

                <button
                  data-testid="delete-product-button"
                  onClick={() => handleDelete(index)}
                >
                  Excluir
                </button>

              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}