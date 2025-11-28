import { Card, CardHeader, CardBody } from "./Card.jsx";
import { Badge } from "./Badge.jsx";
import { ProductPrice } from "./ProductPrice.jsx";
import { ProductReviews } from "./ProductReviews.jsx";
import { AddToBagButton } from "./AddToBagButton.jsx";

export function ProductCard({
    badge,
    title,
    description,
    imageSrc,
    imageAlt,
    price,
    rating,
    reviewsCount,
    children,
    className = "",
}) {
    return (
        <Card className={`flex h-full flex-col overflow-hidden ${className}`}>
            <CardHeader className="p-0">
                <div className="relative h-56 w-full overflow-hidden">
                    <img
                        src={imageSrc}
                        alt={imageAlt}
                        className="h-full w-full object-cover"
                    />

                    {badge && (
                        <div className="absolute left-4 top-4">
                            <Badge>{badge}</Badge>
                        </div>
                    )}
                </div>
            </CardHeader>

            <CardBody className="flex flex-1 flex-col gap-3">
                <div>
                    <h3 className="text-sm font-semibold text-slate-900 mt-6">{title}</h3>

                    {description && (
                        <p className="mt-1 text-xs text-slate-600">{description}</p>
                    )}
                </div>

                <div className="space-y-1 text-sm">
                    <ProductPrice price={price} />
                    {reviewsCount != null && (
                        <ProductReviews rating={rating} count={reviewsCount} />
                    )}
                </div>

                {children && (
                    <div className="mt-1 text-xs text-slate-500">{children}</div>
                )}

                <div className="mt-auto pt-4 flex items-center gap-3">
                    <a
                        href="/products"
                        className="inline-flex items-center justify-center h-10 px-4 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-100"
                    >
                        Voir
                    </a>

                    <AddToBagButton
                        className="h-10 px-4 flex items-center justify-center"
                    />
                </div>
            </CardBody>
        </Card>
    );
}
