
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h3 className="message">Loading details...</h3>;

  if (error) return <h3 className="message">{error}</h3>;

  return (
    <div className="details-container">

      <div className="details-card">

        <img
          src={product.thumbnail}
          alt={product.title}
          className="details-image"
        />

        <div className="details-info">

          <h1>{product.title}</h1>

          <p>{product.description}</p>

          <h2>${product.price}</h2>

          <p>Brand: {product.brand}</p>

          <p>Category: {product.category}</p>

          <p>Rating: ⭐ {product.rating}</p>

          <p>Stock: {product.stock}</p>

          <p>Availability: {product.availabilityStatus}</p>

          <Link to="/" className="back-btn">
            Back to Products
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;
