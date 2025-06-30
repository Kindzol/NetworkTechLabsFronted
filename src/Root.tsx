import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProtectedRoute from "./ProtectedRoute";
import Medicines from "./pages/Medicines";
import Layout from "./layout/Layout";
import MedicineDetails from "./components/MedicineDetails";
import { CartProvider } from "contexts/CartContext"
import Cart from "./pages/Cart";
import Checkout from "./components/CheckoutPage";
import OrderConfirmationPage from "./components/OrderConfirmationPage";
import Profile from "./pages/Profile";
import Cosmetics from "./pages/Cosmetics";
import Supplements from "./pages/Supplements";
import Oils from "./pages/Oils";

function Root() {
  return (
    <CartProvider>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}> {/* Wrap wszystkich chronionych ścieżek w Layout */}
          <Route path="/home" element={<Home />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/medicines/:id" element={<MedicineDetails />} />
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/checkout" element={<Checkout/>} />
          <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
          <Route path="/profile" element={<Profile/>} />
          <Route path="/cosmetics" element={<Cosmetics />} />
          <Route path="/supplements" element={<Supplements />} />
          <Route path="/oils" element={<Oils />} />
        </Route>
      </Route>
    </Routes>
    </CartProvider>
  );
}

export default Root;