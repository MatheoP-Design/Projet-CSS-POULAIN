import React, { useState } from "react";
import ProductGallery from "../components/ProductGallery";
import ProductHighlights from "../components/ProductHighlights";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { products } from "../data.products.js";

function ShopPage() {
  const [selected, setSelected] = useState(products[0]);

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <SiteHeader />

      {/* Conteneur central avec marges */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Galerie dynamique selon le produit sélectionné */}
        <ProductGallery images={selected.images} />

        {/* Liste des produits avec possibilité de sélectionner un produit */}
        <ProductHighlights
          products={products}
          selected={selected}
          setSelected={setSelected}
        />
      </div>
    </div>
  );
}

export default ShopPage;
