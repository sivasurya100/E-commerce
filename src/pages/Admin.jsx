import { useEffect, useState } from "react";

function Admin() {
  const [products, setProducts] = useState([]);

  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    image: "",
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(data);
  }, []);

  // ➕ Add Product
  const addProduct = () => {
    if (!newProduct.title || !newProduct.price) {
      alert("Fill all fields");
      return;
    }

    const updated = [
      ...products,
      { ...newProduct, id: Date.now() },
    ];

    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));

    setNewProduct({ title: "", price: "", image: "" });
  };

  // ❌ Delete
  const deleteProduct = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Panel 🧑‍💼</h2>

      {/* ➕ Add Product */}
      <div style={styles.form}>
        <input
          placeholder="Product Name"
          value={newProduct.title}
          onChange={(e) =>
            setNewProduct({ ...newProduct, title: e.target.value })
          }
        />

        <input
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({ ...newProduct, price: e.target.value })
          }
        />

        <input
          placeholder="Image URL"
          value={newProduct.image}
          onChange={(e) =>
            setNewProduct({ ...newProduct, image: e.target.value })
          }
        />

        <button onClick={addProduct}>Add Product</button>
      </div>

      {/* 📦 Product List */}
      {products.length === 0 ? (
        <p>No Products</p>
      ) : (
        products.map((p) => (
          <div key={p.id} style={styles.card}>
            <img
              src={p.image || "https://via.placeholder.com/80"}
              height="80"
            />

            <div style={{ flex: 1 }}>
              <h4>{p.title}</h4>
              <p>₹{p.price}</p>
            </div>

            <button onClick={() => deleteProduct(p.id)}>
              Delete ❌
            </button>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  card: {
    display: "flex",
    gap: "20px",
    margin: "10px 0",
    alignItems: "center",
    background: "#fff",
    padding: "10px",
    borderRadius: "10px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
  },
};

export default Admin;