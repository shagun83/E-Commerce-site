import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

function ProductDetails({ cart, setCart }) {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct();
  }, []);

  async function getProduct() {
    try {
      const res = await axios.get(`${API}/api/products/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log("Error fetching product:", error);
    }
  }

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      <img src={product.image} alt={product.name} width="300" />

      <h1>{product.name}</h1>

      <p>{product.description}</p>

      <h2>₹{product.price}</h2>

      <p>Category: {product.category}</p>

      <p>Stock: {product.stock}</p>

      <button
        onClick={() => {
          setCart([...cart, product]);
          alert("Product added to cart!");
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;
