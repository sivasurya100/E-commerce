import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ search, setSearch }) {
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const updateCart = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      // 👉 total qty count
      const total = cart.reduce((acc, item) => acc + item.qty, 0);
      setCartCount(total);
    };

    updateCart();

    window.addEventListener("storage", updateCart);
    return () => window.removeEventListener("storage", updateCart);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.nav}>
      <h2 style={styles.logo} onClick={() => navigate("/")}>
        🛒 ShopSphere
      </h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <div style={styles.right}>
        <span style={styles.cart} onClick={() => navigate("/cart")}>
          🛒 Cart ({cartCount})
        </span>

        <button onClick={logout} style={styles.btn}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    background: "#0f172a",
    color: "#fff",
  },
  logo: {
    cursor: "pointer",
  },
  search: {
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    width: "300px",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  cart: {
    cursor: "pointer",
    fontWeight: "bold",
  },
  btn: {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#ef4444",
    color: "#fff",
  },
};

export default Navbar;