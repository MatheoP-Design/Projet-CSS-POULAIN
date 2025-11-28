import groot1_main from "./assets/wow groot.jpg";
import groot1_extra1 from "./assets/duo groot.jpg";
import groot1_extra2 from "./assets/autu groot.jpg";

import groot2_main from "./assets/snow groot.jpg";
import groot2_extra1 from "./assets/uni groot.jpg";
import groot2_extra2 from "./assets/glace groot.jpg";

import groot3_main from "./assets/tenue groot.jpg";
import groot3_extra1 from "./assets/autu groot.jpg";
import groot3_extra2 from "./assets/duo groot.jpg";

import groot4_main from "./assets/plage groot.jpg";
import groot4_extra1 from "./assets/ete groot.jpg";
import groot4_extra2 from "./assets/jsp groot.jpg";

export const products = [
  {
    id: "groot1",
    name: "Groot - Figurine Collector",
    description: "Découvrez Groot dans toute sa splendeur ! Figurine ultra détaillée pour fans et collectionneurs.",
    price: 139,
    discount: 0.15,
    badge: "Nouveau",
    height: "25 cm",
    materials: "Résine de qualité",
    edition: "Édition limitée",
    category: "Figurines",
    images: [groot1_main, groot1_extra1, groot1_extra2],
  },
  {
    id: "groot2",
    name: "Groot - Edition Hiver",
    description: "Groot emmitouflé pour l’hiver, parfait pour décorer votre setup pendant les fêtes.",
    price: 119,
    discount: 0.10,
    badge: "Best-seller",
    height: "22 cm",
    materials: "Résine & textile",
    edition: "Série spéciale",
    category: "Accessoires",
    images: [groot2_main, groot2_extra1, groot2_extra2],
  },
  {
    id: "groot3",
    name: "Groot - Street Style",
    description: "Version moderne de Groot avec une tenue streetwear, pleine d’attitude et de style.",
    price: 129,
    discount: 0.12,
    badge: "Édition limitée",
    height: "24 cm",
    materials: "Résine premium",
    edition: "Collection urbaine",
    category: "Figurines",
    images: [groot3_main, groot3_extra1, groot3_extra2],
  },
  {
    id: "groot4",
    name: "Groot - Mini Figurine",
    description: "Une petite figurine mignonne à collectionner pour compléter votre série.",
    price: 59,
    discount: 0,
    badge: "Nouveau",
    height: "15 cm",
    materials: "Résine & plastique",
    edition: "Série spéciale",
    category: "Accessoires",
    images: [groot4_main, groot4_extra1, groot4_extra2],
  },
];
