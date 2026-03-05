import React, { useState } from "react";
import Toast from "./Toast";

function ProductCard({ product }) {
  const [showToast, setShowToast] = useState(false);

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // 🔥 navbar update
    window.dispatchEvent(new Event("storage"));

    // ✅ show toast
    setShowToast(true);
  };

  return (
    <>
      <div style={styles.card}>
        <img src={product.image} alt={product.title} style={styles.image} />

        <h3 style={styles.title}>{product.title}</h3>

        <p style={styles.price}>₹{product.price}</p>

        <div style={styles.bottom}>
          <span style={styles.category}>{product.category}</span>

          <button style={styles.button} onClick={addToCart}>
            Add
          </button>
        </div>
      </div>

      {/* 🔥 Toast */}
      <Toast
        message="Added to cart ✅"
        show={showToast}
        setShow={setShowToast}
      />
    </>
  );
}

const styles = {
  card: {
    width: "250px",
    height: "360px",
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "contain",
  },
  title: {
    fontSize: "14px",
    minHeight: "45px",
  },
  price: {
    fontWeight: "bold",
    color: "#16a34a",
  },
  bottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  category: {
    background: "#facc15",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "11px",
  },
  button: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default ProductCard;