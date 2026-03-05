import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Home({ search }) {
  const [products, setProducts] = useState([]);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch + merge admin products
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((res) => {
        const apiProducts = res.data;
        const localProducts =
          JSON.parse(localStorage.getItem("products")) || [];

        setProducts([...apiProducts, ...localProducts]); // 🔥 merge
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, []);

  // 🔍 Debounce search
  useEffect(() => {
    const delay = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(delay);
  }, [search]);

  // 🎯 Filter
  const filteredProducts = products.filter((p) => {
    const matchSearch = p.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    const matchCategory =
      category === "all" || p.category === category;

    return matchSearch && matchCategory;
  });

  // 🔥 Loading skeleton
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Loading products... ⏳</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px" }}>Products</h2>

      {/* 🎯 Category */}
      <select
        onChange={(e) => setCategory(e.target.value)}
        style={styles.select}
      >
        <option value="all">All</option>
        <option value="men's clothing">Men</option>
        <option value="women's clothing">Women</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelry</option>
      </select>

      {/* ❌ Empty */}
      {filteredProducts.length === 0 && (
        <h3 style={{ marginTop: "30px" }}>
          No products found 😢
        </h3>
      )}

      {/* 🛍️ Grid */}
      <div style={styles.grid}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  select: {
    padding: "8px",
    borderRadius: "6px",
    marginBottom: "20px",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  },
};

export default Home;