
import React, { useState, useEffect } from "react";

function AdminPanel() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit states
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    price: "",
    description: "",
  });

  // Fetch products
  useEffect(() => {
    fetch("https://dummyjson.com/products/category/smartphones")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  // Delete product
  function handleDelete(id) {
    fetch(`https://dummyjson.com/products/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete product");
        }
        return response.json();
      })
      .then(() => {
        setProducts((prevProducts) =>
          prevProducts.filter((product) => product.id !== id)
        );
      })
      .catch((error) => {
        setError(error.message);
      });
  }

  // Open edit form
  function handleEdit(product) {
    setEditId(product.id);

    setEditForm({
      title: product.title,
      price: product.price,
      description: product.description,
    });
  }

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setEditForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  }

  // Update product
  function handleUpdate() {
    fetch(`https://dummyjson.com/products/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...editForm,
        price: Number(editForm.price),
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to update product");
        }
        return response.json();
      })
      .then((data) => {
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.id === editId
              ? { ...product, ...data }
              : product
          )
        );

        setEditId(null);
      })
      .catch((error) => {
        setError(error.message);
      });
  }

  return (
    <div className="product-container">
      <h1>Admin Panel - Manage Products</h1>

      {loading && <h3 className="message">Loading products...</h3>}

      {error && <h3 className="message">{error}</h3>}

      {!loading && !error && (
        <>
          {/* Edit Form */}
          {editId !== null && (
            <div className="edit-form">
              <h2>Edit Product</h2>

              <input
                type="text"
                name="title"
                value={editForm.title}
                onChange={handleChange}
                placeholder="Product Title"
              />

              <input
                type="number"
                name="price"
                value={editForm.price}
                onChange={handleChange}
                placeholder="Product Price"
              />

              <textarea
                name="description"
                value={editForm.description}
                onChange={handleChange}
                placeholder="Product Description"
              />

              <button
                className="edit-btn"
                onClick={handleUpdate}
              >
                Update Product
              </button>

              <button
                className="delete-btn"
                onClick={() => setEditId(null)}
              >
                Cancel
              </button>
            </div>
          )}

          {/* Product List */}
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="product-image"
                />

                <h3>{product.title}</h3>

                <p className="description">
                  {product.description}
                </p>

                <p className="price">${product.price}</p>

                <p>Rating: ⭐ {product.rating}</p>

                <button
                  className="edit-btn"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default AdminPanel;
