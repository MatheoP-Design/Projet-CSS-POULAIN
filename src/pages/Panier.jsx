import React, { useState } from "react";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { Card, CardHeader, CardBody } from "../components/Card.jsx";
import { ProductPrice } from "../components/ProductPrice.jsx";
import { products } from "../data.products";

export default function Panier() {
  const [cartItems, setCartItems] = useState([
    { ...products[0], quantity: 1 },
    { ...products[1], quantity: 2 },
    { ...products[2], quantity: 1 },
  ]);

  const updateQuantity = (id, value) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, value) } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * (1 - (item.discount || 0)) * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900">Votre panier</h1>
          <p className="text-sm text-slate-600">
            Vérifiez vos produits, ajustez les quantités et finalisez votre commande.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-[2fr,1fr]">
          {/* Liste des produits */}
          <div className="space-y-4">
            {cartItems.length === 0 && (
              <p className="text-center text-slate-500">Votre panier est vide.</p>
            )}

            {cartItems.map((item) => (
              <Card key={item.id} className="shadow-sm hover:shadow-md transition">
                <CardBody className="flex flex-col md:flex-row gap-3 p-3 md:p-4">
                  {/* Image produit */}
                  <div className="w-full md:w-28 h-28 md:h-32 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-sm md:text-base font-semibold text-slate-900">
                          {item.name}
                        </h2>
                        {item.badge && (
                          <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Contrôles quantité et suppression */}
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-5 h-5 bg-gray-200 rounded flex items-center justify-center text-sm hover:bg-gray-300"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          min={1}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                          className="w-10 text-center border rounded text-sm py-0.5"
                        />
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-5 h-5 bg-gray-200 rounded flex items-center justify-center text-sm hover:bg-gray-300"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-red-600 hover:underline"
                      >
                        Supprimer
                      </button>
                    </div>

                    {/* Prix */}
                    <div className="mt-1">
                      <ProductPrice
                        price={item.price * item.quantity}
                        discount={item.discount}
                      />
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          {/* Récapitulatif */}
          <aside className="space-y-4">
            <Card className="shadow-sm">
              <CardHeader>
                <h2 className="text-base font-semibold text-slate-900">Récapitulatif</h2>
              </CardHeader>
              <CardBody className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Sous-total</span>
                  <span>{subtotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Livraison</span>
                  <span>Offerte</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-semibold text-slate-900">
                  <span>Total</span>
                  <span>{subtotal.toFixed(2)} €</span>
                </div>

                <button
                  className="w-full mt-2 bg-green-700 text-white py-2 rounded hover:bg-green-800 transition"
                  disabled={cartItems.length === 0}
                >
                  Valider la commande
                </button>
              </CardBody>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
