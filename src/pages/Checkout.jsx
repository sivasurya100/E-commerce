import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Toast from "../components/Toast";

function Checkout() {
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("cod");
  const [showToast, setShowToast] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  // ✅ COMMON ORDER SAVE FUNCTION
  const saveOrder = (paymentId = null) => {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      address,
      payment,
      paymentId: paymentId || "COD",
      status: "Placed",
      date: new Date().toLocaleString(),
    };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");

    window.dispatchEvent(new Event("storage"));

    setShowToast(true);

    setTimeout(() => {
      navigate("/orders");
    }, 1500);
  };

  // ✅ COD ORDER
  const placeOrder = () => {
    if (!address) {
      alert("Enter address");
      return;
    }

    saveOrder();
  };

  // ✅ RAZORPAY PAYMENT
  const handlePayment = () => {
    if (!address) {
      alert("Enter address");
      return;
    }

    const options = {
      key: "rzp_test_123456789", // 🔥 replace with your real key
      amount: total * 100,
      currency: "INR",
      name: "ShopSphere",
      description: "Order Payment",
      handler: function (response) {
        saveOrder(response.razorpay_payment_id);
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Checkout 🧾</h2>

      {/* Address */}
      <textarea
        placeholder="Enter delivery address..."
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{
          width: "100%",
          height: "100px",
          marginBottom: "20px",
          padding: "10px",
        }}
      />

      {/* Payment */}
      <h3>Payment Method</h3>
      <select
        value={payment}
        onChange={(e) => setPayment(e.target.value)}
        style={{ padding: "8px", marginBottom: "20px" }}
      >
        <option value="cod">Cash on Delivery</option>
        <option value="online">Online (Razorpay)</option>
      </select>

      {/* Order summary */}
      <h3>Order Summary</h3>

      {cart.map((item) => (
        <div key={item.id}>
          {item.title} x {item.qty} = ₹{item.price * item.qty}
        </div>
      ))}

      <h2>Total: ₹{total.toFixed(2)}</h2>

     {/* ✅ COD Order */}
      <button onClick={placeOrder} style={styles.btn}>
      Place Order 🚀
     </button>

     {/* 💳 Razorpay Payment */}
     <button
    onClick={handlePayment}
    style={{ ...styles.btn, background: "#f59e0b" }}
    >
    Pay & Place Order 💳
   </button>

      

      <Toast
        message="Order placed successfully 🎉"
        show={showToast}
        setShow={setShowToast}
      />
    </div>
  );
}

const styles = {
  btn: {
    marginTop: "20px",
    padding: "12px 20px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
  },
};

export default Checkout;