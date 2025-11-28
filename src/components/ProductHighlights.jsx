import React, { useState } from "react";
import { ProductReviews } from "./ProductReviews";
import { ProductPrice } from "./ProductPrice";
import clsx from "clsx";

function ProductHighlights({ products = [], selected = {}, setSelected }) {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => setQuantity(quantity + 1);
  const decreaseQuantity = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  const reviews = [
    {
      id: 1,
      name: "Lucas M.",
      avatar: "https://i.pravatar.cc/60?img=12",
      rating: 5,
      comment:
        "Figurine magnifique ! Les détails sont incroyables, on dirait vraiment Groot. Livraison rapide et emballage parfait.",
    },
    {
      id: 2,
      name: "Emma P.",
      avatar: "https://i.pravatar.cc/60?img=45",
      rating: 4,
      comment:
        "Très belle pièce pour ma collection Marvel. Un peu chère mais la qualité est au rendez-vous.",
    },
    {
      id: 3,
      name: "Théo D.",
      avatar: "https://i.pravatar.cc/60?img=32",
      rating: 5,
      comment:
        "J’adore cette version de Groot ! Parfaite sur mon étagère, les finitions sont top.",
    },
    {
      id: 4,
      name: "Arthure R  .",
      avatar: "https://i.pravatar.cc/60?img=18",
      rating: 3,
      comment:
        "Ouais pas mal, peut mieux faire.",
    },
  ];

  return (
    <div className="p-6 md:p-10 mx-4 md:mx-16 my-8 flex flex-col md:flex-row gap-8 bg-surface rounded-ds">
      <div className="flex-1 pr-6">
        {selected?.badge && (
          <span className={clsx("ds-badge mb-3", "bg-green-500 text-white")}>
            {selected.badge}
          </span>
        )}

        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          {selected?.name || "Nom du produit"}
        </h2>

        <p className="text-muted-foreground mb-4 leading-relaxed">
          {selected?.description || "Description non disponible."}
        </p>

        <ul className="list-disc list-inside text-muted-foreground mb-4 space-y-1">
          <li>
            <span className="font-semibold">Hauteur :</span> {selected?.height || "-"}
          </li>
          <li>
            <span className="font-semibold">Matériaux :</span> {selected?.materials || "-"}
          </li>
          <li>
            <span className="font-semibold">Édition :</span> {selected?.edition || "-"}
          </li>
        </ul>

        <div className="mt-8">
          <h3 className="text-2xl font-bold mb-4">Avis des clients ⭐</h3>
          <div className="space-y-6">
            {reviews.map((review) => review && <ProductReviews key={review.id} review={review} />)}
          </div>
        </div>
      </div>

      <div className="hidden md:block w-px bg-border rounded-full"></div>

      <div className="flex flex-col gap-6 md:w-72 p-4">
        <div>
          <h4 className="font-semibold mb-2">Choisir une figurine</h4>
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {products.map((prod) => (
              <img
                key={prod.id}
                src={prod.images?.[0] || ""}
                alt={prod.name || "Produit"}
                onClick={() => setSelected(prod)}
                className={clsx(
                  "w-20 h-20 md:w-24 md:h-24 object-cover rounded-ds cursor-pointer border-2 transition-transform transform hover:scale-105",
                  selected?.id === prod.id ? "border-primary" : "border-border"
                )}
              />
            ))}
          </div>
        </div>

        <ProductPrice
          price={selected?.price || 0}
          currency="$"
          discount={selected?.discount || 0}
          quantity={quantity}
        />



        <div>
          <h4 className="font-semibold mb-2">Quantité</h4>
          <div className="flex items-center space-x-2">
            <button
              onClick={decreaseQuantity}
              className={clsx(
                "ds-btn-secondary w-8 h-8 p-0 flex items-center justify-center bg-gray-200 hover:bg-gray-300"
              )}
            >
              -
            </button>
            <span className="w-10 text-center font-semibold">{quantity}</span>
            <button
              onClick={increaseQuantity}
              className={clsx(
                "ds-btn-secondary w-8 h-8 p-0 flex items-center justify-center bg-gray-200 hover:bg-gray-300"
              )}
            >
              +
            </button>
          </div>
        </div>

        <button className={clsx("ds-btn w-full mt-2")}>Ajouter au panier</button>
      </div>
    </div>
  );
}

export default ProductHighlights;
