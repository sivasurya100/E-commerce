import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(data.reverse()); // latest first
  }, []);

  if (orders.length === 0) {
    return <h2 style={{ padding: "20px" }}>No Orders Yet 😢</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div key={order.id} style={styles.card}>
          
          <div style={styles.header}>
            <span>Order ID: #{order.id}</span>
            <span>{order.date}</span>
          </div>

          <div>
            {order.items.map((item) => (
              <div key={item.id} style={styles.item}>
                <img src={item.image} width="50" />
                <div>
                  <p>{item.title}</p>
                  <p>Qty: {item.qty}</p>
                </div>
                <p>₹{item.price * item.qty}</p>
              </div>
            ))}
          </div>

          <h3>Total: ₹{order.total.toFixed(2)}</h3>

          <p><strong>Address:</strong> {order.address}</p>

          <span style={styles.status}>Delivered ✅</span>

        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: "15px",
    margin: "15px 0",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  status: {
    color: "green",
    fontWeight: "bold",
  },
};

export default Orders;