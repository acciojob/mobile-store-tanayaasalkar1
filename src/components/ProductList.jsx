
import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">MobileStore</h2>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/adminPanel">Admin</NavLink>
        </div>
      </nav>

      {/* Product List */}
      <div className="product-container">
        <h1>Our Smartphones</h1>

        {loading && <h3 className="message">Loading products...</h3>}

        {error && <h3 className="message">{error}</h3>}

        {!loading && !error && (
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="product-image"
                  />
                </Link>

                <h3>{product.title}</h3>
                <p className="description">{product.description}</p>
                <p className="price">${product.price}</p>
                <p>Rating: ⭐ {product.rating}</p>

                <Link
                  to={`/products/${product.id}`}
                  className="details-btn"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default ProductList;
