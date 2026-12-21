import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import AllFoods from "../pages/AllFoods";
import FoodDetails from "../pages/FoodDetails";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Register from "../pages/Register";
import About from "../pages/About";
import Favorite from "../pages/Favorite";
import AdminDemo from "../pages/AdminDemo";

const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/Menu" element={<AllFoods />} />
      <Route path="/About" element={<About />} />
      <Route path="/foods/:id" element={<FoodDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/Favorite" element={<Favorite />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin-demo" element={<AdminDemo />} />
      <Route
        path="*"
        element={
          <div className="empty-state">
            <h1>Page introuvable</h1>
            <a href="/Menu">Revenir à la carte</a>
          </div>
        }
      />
    </Routes>
  );
};

export default Routers;
