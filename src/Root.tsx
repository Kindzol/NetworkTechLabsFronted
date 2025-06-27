import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProtectedRoute from "./ProtectedRoute";
import Medicines from "./pages/Medicines";
import Layout from "./layout/Layout";
import MedicineDetails from "./components/MedicineDetails";

function Root() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}> {/* Wrap wszystkich chronionych ścieżek w Layout */}
          <Route path="/home" element={<Home />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/medicines/:id" element={<MedicineDetails />} />
          {/* Other protected routes */}
        </Route>
      </Route>
    </Routes>
  );
}

export default Root;