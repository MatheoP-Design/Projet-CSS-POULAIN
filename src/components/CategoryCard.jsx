import React from "react";
import { Card, CardBody } from "./Card.jsx";
import { Badge } from "./Badge.jsx";

export function CategoryCard({ label, badge, imageSrc, imageAlt }) {
    return (
        <Card className="cursor-pointer overflow-hidden bg-white transition hover:-translate-y-1 hover:shadow-ds">
            <CardBody className="space-y-3">
                {badge && <Badge className="mt-2">{badge}</Badge>}
                <p className="text-sm font-medium text-slate-900">{label}</p>
                <p className="text-xs text-slate-500">
                    Parcours cette catégorie pour découvrir nos meilleurs produits.
                </p>
            </CardBody>

            {/* Image en bas */}
            {imageSrc && (
                <div className="h-32 w-full overflow-hidden">
                    <img
                        src={imageSrc}
                        alt={imageAlt || label}
                        className="h-full w-full object-cover"
                    />
                </div>
            )}
        </Card>
    );
}
