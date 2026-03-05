import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { OrderProvider } from "./context/OrderContext";
import Admin from "./pages/Admin";

function App() {
  const [search, setSearch] = useState(""); // 🔥 ADD THIS

  return (
    <OrderProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>

            {/* 🔥 PASS PROPS HERE */}
            <Navbar search={search} setSearch={setSearch} />

            <div className="container">
              <Routes>
                <Route path="/login" element={<Login />} />

                {/* 🔥 PASS SEARCH TO HOME */}
                <Route path="/" element={<Home search={search} />} />

                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/admin" element={<Admin />} />
                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute>
                      <Cart />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <Checkout />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <Orders />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>

          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </OrderProvider>
  );
}

export default App;