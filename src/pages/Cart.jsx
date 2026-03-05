import { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  // load cart
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  // update localStorage
  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // 🔥 update navbar
    window.dispatchEvent(new Event("storage"));
  };

  // increase qty
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );
    updateCart(updated);
  };

  // decrease qty
  const decreaseQty = (id) => {
    const updated = cart
      .map((item) =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter((item) => item.qty > 0);

    updateCart(updated);
  };

  // remove item
  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    updateCart(updated);
  };

  // total price
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <h3>Cart is empty 😢</h3>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} style={styles.card}>
              <img src={item.image} alt="" style={styles.image} />

              <div style={{ flex: 1 }}>
                <h4>{item.title}</h4>
                <p>₹{item.price}</p>

                <div>
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span style={{ margin: "0 10px" }}>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </div>

              <button onClick={() => removeItem(item.id)} style={styles.remove}>
                ❌
              </button>
            </div>
          ))}

          <h2>Total: ₹{total.toFixed(2)}</h2>

          <button style={styles.checkout}>Proceed to Checkout</button>
        </>
      )}
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "15px",
    margin: "10px 0",
    border: "1px solid #ddd",
    borderRadius: "10px",
  },
  image: {
    width: "80px",
    height: "80px",
    objectFit: "contain",
  },
  remove: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
  },
  checkout: {
    marginTop: "20px",
    padding: "10px 20px",
    background: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default Cart;