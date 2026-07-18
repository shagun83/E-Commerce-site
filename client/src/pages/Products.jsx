import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const response = await axios.get(
        "https://e-commerce-backend-qcb3.onrender.com/api/products",
      );

      console.log(response.data);
      setProducts(response.data);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  }

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((product) =>
      category === "All" ? true : product.category === category,
    );

  return (
    <div className="container">
      <h1 className="title">Products 🛒</h1>

      <input
        className="search-box"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>

        <option value="Mobile">Mobile</option>

        <option value="Laptop">Laptop</option>

        <option value="Headphones">Headphones</option>
      </select>

      <div className="products">
        {filteredProducts.length === 0 ? (
          <h2>No Products Found</h2>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        )}
      </div>
    </div>
  );
}

export default Products;
