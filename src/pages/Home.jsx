import React from "react";
import { Link } from "react-router-dom";
import { SiteHeader } from "../components/SiteHeader.jsx";
import { Badge } from "../components/Badge.jsx";
import { Button } from "../components/Button.jsx";
import { Card, CardBody } from "../components/Card.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { Input } from "../components/Input.jsx";
import { products } from "../data.products.js";
import { CategoryCard } from "../components/CategoryCard.jsx";

import grootHero from "../assets/Je_s'appelle_Groot.png";

import figurinesImg from "../assets/fuck groot.jpg";
import accessoiresImg from "../assets/oh groot.jpg";
import postersImg from "../assets/uni groot.jpg";
import packsImg from "../assets/snow groot.jpg";
import cadeauxImg from "../assets/autu groot.jpg";

export default function HomeGroot() {
    return (
        <div className="min-h-screen bg-slate-50">
            <SiteHeader />

            <main className="mx-auto max-w-6xl space-y-12 px-4 py-8">
                {/* HERO */}
                <section className="grid items-center gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)]">
                    <div className="space-y-5">
                        {/* Badge principal */}
                        <Badge className="bg-green-600 text-white">Collections Groot 2025</Badge>

                        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                            Des figurines Baby Groot <span className="text-green-600">adorables pour tous les fans.</span>
                        </h1>
                        <p className="max-w-lg text-sm text-slate-600">
                            Découvre notre sélection de figurines Groot, accessoires et objets de collection.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <Link to="/products">
                                <Button variant="primary" className="px-5">Découvrir la collection</Button>
                            </Link>
                            <Link to="/liste-produits">
                                <Button variant="secondary" className="px-5">Voir tous les produits</Button>
                            </Link>
                        </div>

                        {/* Bandeau infos */}
                        <div className="flex flex-wrap gap-6 text-xs text-slate-500">
                            <div className="flex items-center gap-2">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-600" />
                                Livraison offerte dès 80 €
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-600" />
                                Retour sous 30 jours
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-600" />
                                Qualité contrôlée
                            </div>
                        </div>
                    </div>

                    <Card className="overflow-hidden">
                        <CardBody className="p-0 aspect-video">
                            <img src={grootHero} alt="Collection Baby Groot" className="h-full w-full" />
                        </CardBody>
                    </Card>
                </section>

                {/* CATEGORIES */}
                <section className="space-y-4">
                    <div className="flex items-baseline justify-between">
                        <h2 className="text-lg font-semibold tracking-tight text-slate-900">Catégories populaires</h2>
                        <Link to="/liste-produits" className="text-xs font-medium text-green-600 hover:underline">
                            Voir tous les produits
                        </Link>
                    </div>

                    <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-5">
                        <CategoryCard label="Figurines" badge="Incontournable" imageSrc={figurinesImg} />
                        <CategoryCard label="Accessoires" badge="Fun" imageSrc={accessoiresImg} />
                        <CategoryCard label="Posters" badge="Décoration" imageSrc={postersImg} />
                        <CategoryCard label="Packs Collector" badge="Économique" imageSrc={packsImg} />
                        <CategoryCard label="Cadeaux" badge="Idée cadeau" imageSrc={cadeauxImg} />
                    </div>
                </section>

                {/* BEST SELLERS */}
                <section className="space-y-4">
                    <h2 className="text-lg font-semibold tracking-tight text-slate-900">Best sellers</h2>
                    <p className="text-sm text-slate-600">Les figurines Baby Groot les plus appréciées.</p>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {products.slice(0, 3).map(product => (
                            <ProductCard
                                key={product.id}
                                badge={product.badge}
                                title={product.name}
                                description={product.description}
                                imageSrc={product.images[0]}
                                imageAlt={product.name}
                                price={product.price}
                            />
                        ))}
                    </div>
                </section>

                {/* NOUVEAUTÉS */}
                <section className="space-y-4">
                    <h2 className="text-lg font-semibold tracking-tight text-slate-900">Nouveautés</h2>
                    <p className="text-sm text-slate-600">Les dernières figurines Baby Groot ajoutées à la collection.</p>

                    <div className="grid gap-6 md:grid-cols-4">
                        {products.map(product => (
                            <ProductCard
                                key={product.id}
                                badge={product.badge}
                                title={product.name}
                                description={product.description}
                                imageSrc={product.images[0]}
                                imageAlt={product.name}
                                price={product.price}
                            />
                        ))}
                    </div>
                </section>

                {/* NEWSLETTER */}
                <section className="rounded-2xl bg-green-600 px-6 py-8 text-slate-50 md:flex md:items-center md:justify-between">
                    <div className="max-w-md space-y-1">
                        <h2 className="text-lg font-semibold text-background">Reste au courant des prochains drops Groot</h2>
                        <p className="text-sm text-background">Reçois les nouveautés, restocks et offres exclusives Baby Groot.</p>
                    </div>

                    <form className="mt-4 flex w-full max-w-md flex-col gap-3 md:mt-0 md:flex-row">
                        <Input label="" type="email" placeholder="ton.email@exemple.com" className="flex-1" />
                        <Button type="submit" variant="primary" className="w-full md:w-auto bg-slate-900 text-white">
                            S'inscrire
                        </Button>
                    </form>
                </section>
            </main>

            <footer className="border-t bg-white">
                <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
                    <p>© 2025 Baby Groot Store. Tous droits réservés.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-slate-700">Mentions légales</a>
                        <a href="#" className="hover:text-slate-700">CGV</a>
                        <a href="#" className="hover:text-slate-700">Politique de confidentialité</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}