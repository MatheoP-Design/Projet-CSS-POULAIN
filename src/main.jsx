import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Styleguide from "./pages/Styleguide.jsx";
import ListeProduits from "./pages/ListeProduits.jsx";
import Panier from "./pages/Panier.jsx";
import Product from "./pages/Product.jsx";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/styleguide" element={<Styleguide />} />
        <Route path="/liste-produits" element={<ListeProduits />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/products" element={<Product />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
