import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [qty, setQty] = useState(1);

  // Fetch products
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((res) => {
        const data = res.data;

        const shoes = data.map((item, i) => ({
          ...item,
          id: item.id + 100,
          title: "Shoes " + item.title,
          category: "shoes",
          price: item.price + 50,
          image: "https://via.placeholder.com/150?text=Shoes+" + i,
        }));

        const phones = data.map((item, i) => ({
          ...item,
          id: item.id + 200,
          title: "Phone " + item.title,
          category: "phones",
          price: item.price + 200,
          image: "https://via.placeholder.com/150?text=Phone+" + i,
        }));

        setAllProducts([...data, ...shoes, ...phones]);
      })
      .catch((err) => console.log(err));
  }, []);

  // Find product
  useEffect(() => {
    if (allProducts.length === 0) return;

    const found = allProducts.find(
      (item) => item.id === parseInt(id)
    );
    setProduct(found);
  }, [id, allProducts]);

  if (!product) return <h2>Loading...</h2>;

  // Related products
  const related = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // ✅ Add to cart (merge qty)
  const handleAddToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...product, qty });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // update navbar
    window.dispatchEvent(new Event("storage"));

    alert("Added to cart ✅");
  };

  return (
    <div style={{ padding: "30px" }}>

      <div style={{ display: "flex", gap: "50px", flexWrap: "wrap" }}>

        {/* IMAGE */}
        <div>
          <img
            src={product.image}
            alt={product.title}
            style={{
              height: "320px",
              transition: "0.3s",
              cursor: "zoom-in"
            }}
            onMouseOver={(e) => e.target.style.transform = "scale(1.1)"}
            onMouseOut={(e) => e.target.style.transform = "scale(1)"}
          />
        </div>

        {/* DETAILS */}
        <div style={{ maxWidth: "500px" }}>
          <h2>{product.title}</h2>

          <p style={{ color: "#555" }}>{product.description}</p>

          <h2 style={{ color: "green" }}>
            ₹ {(product.price * qty).toFixed(2)}
          </h2>

          <p>
            <strong>Category:</strong> {product.category}
          </p>

          {product.rating && (
            <p>⭐ {product.rating.rate} / 5</p>
          )}

          {/* QTY */}
          <div style={{ margin: "15px 0" }}>
            <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
            <span style={{ margin: "0 15px" }}>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          {/* BUTTONS */}
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={handleAddToCart}
              style={styles.cartBtn}
            >
              Add to Cart 🛒
            </button>

            <button
              onClick={() => navigate("/cart")}
              style={styles.buyBtn}
            >
              Buy Now ⚡
            </button>
          </div>
        </div>
      </div>

      {/* RELATED */}
      <h3 style={{ marginTop: "50px" }}>Related Products</h3>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {related.map((item) => (
          <div
            key={item.id}
            style={styles.relatedCard}
            onClick={() => navigate(`/product/${item.id}`)}
          >
            <img src={item.image} height="100" />
            <p>{item.title.slice(0, 25)}</p>
            <p>₹{item.price}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

const styles = {
  cartBtn: {
    padding: "10px 20px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px"
  },
  buyBtn: {
    padding: "10px 20px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px"
  },
  relatedCard: {
    width: "150px",
    cursor: "pointer",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    textAlign: "center"
  }
};

export default ProductDetails;