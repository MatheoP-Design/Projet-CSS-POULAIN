import React from "react";
import { Button } from "../components/Button.jsx";
import { Card, CardBody } from "../components/Card.jsx";
import { Input } from "../components/Input.jsx";
import { Badge } from "../components/Badge.jsx";
import { ProductPrice } from "../components/ProductPrice.jsx";
import { ProductReviews } from "../components/ProductReviews.jsx";
import ProductHighlights from "../components/ProductHighlights.jsx";
import { AddToBagButton } from "../components/AddToBagButton.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { CategoryCard } from "../components/CategoryCard.jsx";
import ProductGallery from "../components/ProductGallery.jsx";
import { SiteHeader } from "../components/SiteHeader.jsx";

// Import images
import groot1_main from "../assets/wow groot.jpg";
import groot2_main from "../assets/snow groot.jpg";
import groot3_main from "../assets/tenue groot.jpg";

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4 border-b border-slate-200 pb-10">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        </div>
        <a href={`#${id}`} className="text-xs text-slate-400 hover:text-slate-600">
          #{id}
        </a>
      </div>
      {children}
    </section>
  );
}

function Swatch({ label, varName }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 text-xs">
      <div
        className="h-10 w-14 rounded-lg border border-slate-200"
        style={{ background: `var(${varName})` }}
      />
      <div className="flex flex-col">
        <span className="font-medium text-slate-900">{label}</span>
        <span className="font-mono text-[11px] text-slate-500">{varName}</span>
      </div>
    </div>
  );
}

const productsExample = [
  {
    id: "1",
    name: "Groot Collector",
    description: "Figurine ultra détaillée",
    price: 139,
    badge: "Nouveau",
    images: [groot1_main],
  },
  {
    id: "2",
    name: "Groot Edition Hiver",
    description: "Version hivernale adorable",
    price: 119,
    badge: "Best-seller",
    images: [groot2_main],
  },
  {
    id: "3",
    name: "Groot Street Style",
    description: "Version moderne streetwear",
    price: 129,
    badge: "Édition limitée",
    images: [groot3_main],
  },
];

// Exemples 
const categoriesExample = [
  { label: "Figurines", badge: "Incontournable", imageSrc: groot1_main },
  { label: "Accessoires", badge: "Fun", imageSrc: groot2_main },
  { label: "Posters", badge: "Décoration", imageSrc: groot3_main },
];

export default function Styleguide() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />

      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8">
        <aside className="hidden w-48 shrink-0 md:block">
          <nav className="sticky top-24 space-y-2 text-xs text-slate-600">
            {[
              ["tokens", "Tokens"],
              ["buttons", "Boutons"],
              ["badges", "Badges"],
              ["productcard", "ProductCard"],
              ["categorycard", "CategoryCard"],
              ["gallery", "ProductGallery"],
              ["inputs", "Formulaires"],
              ["price", "Prix & avis"],
              ["highlights", "Highlights"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="block rounded-md px-2 py-1 hover:bg-slate-100"
              >
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <main className="flex-1 space-y-10">
          {/* Tokens */}
          <Section id="tokens" title="Tokens de base">
            <div className="grid gap-4 md:grid-cols-3">
              <Swatch label="Background" varName="--background" />
              <Swatch label="Primary" varName="--primary" />
              <Swatch label="Secondary" varName="--secondary" />
              <Swatch label="Muted" varName="--muted" />
              <Swatch label="Border" varName="--border" />
            </div>
          </Section>

          {/* Buttons */}
          <Section id="buttons" title="Boutons">
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="mt-4">
              <AddToBagButton />
            </div>
          </Section>

          {/* Badges */}
          <Section id="badges" title="Badges">
            <div className="flex gap-3 flex-wrap">
              <Badge>Nouveau</Badge>
              <Badge>Best-seller</Badge>
              <Badge variant="secondary">Édition limitée</Badge>
            </div>
          </Section>

          {/* ProductCard */}
          <Section id="productcard" title="ProductCard">
            <div className="grid gap-6 md:grid-cols-3">
              {productsExample.map((p) => (
                <ProductCard
                  key={p.id}
                  title={p.name}
                  description={p.description}
                  badge={p.badge}
                  price={p.price}
                  imageSrc={p.images[0]}
                  imageAlt={p.name}
                />
              ))}
            </div>
          </Section>

          {/* CategoryCard */}
          <Section id="categorycard" title="CategoryCard">
            <div className="grid gap-6 md:grid-cols-3">
              {categoriesExample.map((c) => (
                <CategoryCard
                  key={c.label}
                  label={c.label}
                  badge={c.badge}
                  imageSrc={c.imageSrc}
                />
              ))}
            </div>
          </Section>

          <Section id="gallery" title="ProductGallery">
            <div className="max-w-3xl mx-auto">
              <ProductGallery
                images={[groot1_main, groot2_main, groot3_main]}
                className="h-60 w-full object-contain"
              />
            </div>
          </Section>



          {/* Inputs */}
          <Section id="inputs" title="Champs de formulaire">
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Référence produit" placeholder="Ex : FIG-GROOT-001" />
              <Input label="EAN" placeholder="Ex : 361XXXXXXX" />
              <Input label="Quantité" type="number" min={1} defaultValue={1} />
              <Input label="Remarque interne" placeholder="Ex : Mettre en avant..." />
            </div>
          </Section>

          {/* Price & Reviews */}
          <Section id="price" title="Prix & avis">
            <Card>
              <CardBody className="space-y-4 mt-6">
                <ProductPrice price={200} discount={0.15} />
                <ProductReviews rating={4.6} count={128} />
              </CardBody>
            </Card>
          </Section>

          {/* Highlights */}
          <Section id="highlights" title="Highlights produit">
            <Card>
              <CardBody>
                <ProductHighlights products={productsExample} />
              </CardBody>
            </Card>
          </Section>
        </main>
      </div>
    </div>
  );
}
