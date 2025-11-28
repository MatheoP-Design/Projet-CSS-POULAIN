import React, { useState } from "react";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { Card, CardBody } from "../components/Card.jsx";
import { Badge } from "../components/Badge.jsx";
import { ProductPrice } from "../components/ProductPrice.jsx";
import { products } from "../data.products";

const FILTERS = ["Tout", "Figurines", "Accessoires"];
const SORT_OPTIONS = ["Popularité", "Prix croissant", "Prix décroissant", "Nouveautés"];

// Exemple de notes pour chaque produit
const reviews = {
  groot1: { rating: 4.5, count: 24 },
  groot2: { rating: 4.8, count: 15 },
  groot3: { rating: 4.2, count: 32 },
};

export default function ProductListGroot() {
  const [activeFilter, setActiveFilter] = useState("Tout");
  const [sortBy, setSortBy] = useState("Popularité");

  // Filtrer les produits selon la catégorie
  let filteredProducts =
    activeFilter === "Tout"
      ? products
      : products.filter((p) => p.category === activeFilter);

  // Trier les produits
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "Prix croissant":
        return a.price - b.price;
      case "Prix décroissant":
        return b.price - a.price;
      case "Nouveautés":
        return b.id.localeCompare(a.id);
      default:
        return (reviews[b.id]?.rating || 0) - (reviews[a.id]?.rating || 0);
    }
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        {/* Titre */}
        <header className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Catalogue Baby Groot
            </h1>
            <p className="mt-1 text-sm text-slate-600 max-w-xl">
              Parcourez notre sélection de figurines Baby Groot. Cliquez sur un produit pour en savoir plus ou l’ajouter à votre panier.
            </p>
          </div>

          <p className="text-xs text-slate-500">{filteredProducts.length} produit(s) affiché(s)</p>
        </header>

        {/* Filtres & tri */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Filtres */}
          <div className="flex flex-wrap gap-3">
            {FILTERS.map((filter) => {
              const selected = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={[
                    "rounded-full px-4 py-1.5 text-xs font-medium transition",
                    selected
                      ? "bg-green-700 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                  ].join(" ")}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {/* Trier par */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Trier par :</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs shadow-sm focus:outline-none focus:ring-2 focus:ring-green-600"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grille produits */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const productReview = reviews[product.id] || { rating: 0, count: 0 };
            return (
              <Card key={product.id}>
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-lg bg-slate-100">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                  {product.badge && (
                    <Badge className="absolute top-2 left-2 bg-green-600 text-white">
                      {product.badge}
                    </Badge>
                  )}
                </div>

                <CardBody className="space-y-2 mt-3">
                  {/* Titre et description */}
                  <h2 className="text-base font-semibold text-slate-900">{product.name}</h2>
                  <p className="text-xs text-slate-600 line-clamp-3">{product.description}</p>

                  {/* Note avec étoiles */}
                  <div className="flex items-center gap-2 text-xs">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={i < Math.round(productReview.rating) ? "text-yellow-400" : "text-slate-300"}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-slate-500">({productReview.count})</span>
                  </div>

                  {/* Prix */}
                  <ProductPrice price={product.price} discount={product.discount} />

                  <button className="w-full mt-3 bg-green-700 text-white py-2 rounded hover:bg-green-800">
                    Voir le produit
                  </button>
                </CardBody>
              </Card>
            );
          })}
        </section>
      </main>
    </div>
  );
}
