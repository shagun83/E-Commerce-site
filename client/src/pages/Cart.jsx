function Cart({ cart, setCart }) {
  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      <h2>
        Total: ₹{cart.reduce((total, product) => total + product.price, 0)}
      </h2>

      {cart.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <div className="products">
          {cart.map((product, index) => (
            <div className="card" key={index}>
              <img src={product.image} alt={product.name} />

              <h2>{product.name}</h2>

              <h3>₹{product.price}</h3>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "10px",
                  margin: "15px 0",
                }}
              >
                <button>-</button>

                <span>1</span>

                <button>+</button>
              </div>

              <button
                onClick={() => {
                  const updatedCart = cart.filter((_, i) => i !== index);
                  setCart(updatedCart);
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
