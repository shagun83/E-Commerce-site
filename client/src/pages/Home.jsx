import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-content">
        <h1>Welcome to Our Shop 🛒</h1>

        <p>
          Discover amazing products at the best prices. Shop easily and enjoy a
          smooth shopping experience.
        </p>

        <button onClick={() => navigate("/products")}>Shop Now</button>
      </div>
    </div>
  );
}

export default Home;
