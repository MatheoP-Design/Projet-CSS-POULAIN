import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "./Button.jsx";
import { ShoppingCart, Menu, X } from "lucide-react";
import grootLogo from "../assets/Je_s'appelle_Groot.png";

export function SiteHeader() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const toggleMobile = () => setMobileOpen(!mobileOpen);

    const navLinkClasses = ({ isActive }) =>
        [
            "block px-3 py-2 rounded text-sm transition-colors",
            isActive ? "text-green-700 font-medium" : "text-slate-600",
            "hover:text-green-800 hover:bg-slate-100",
        ].join(" ");

    return (
        <header className="border-b bg-white">
            <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3 md:py-2">
                <Link to="/" className="flex items-center gap-2 md:gap-3">
                    <img src={grootLogo} alt="Logo Baby Groot" className="w-12 h-10 md:w-14 md:h-12" />
                    <span className="text-sm md:text-base text-green-700 font-semibold tracking-tight">
                        BABY GROOT STORE
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-4">
                    <NavLink to="/liste-produits" className={navLinkClasses}>
                        Tous les produits
                    </NavLink>
                    <NavLink to="/styleguide" className={navLinkClasses}>
                        Styleguide
                    </NavLink>
                </nav>

                <div className="hidden md:flex items-center gap-2">
                    <Link
                        to="/panier"
                        className="relative flex items-center gap-1 rounded-full border border-green-600 px-2 py-1 text-xs text-green-700 hover:border-green-700 hover:bg-green-50"
                    >
                        <ShoppingCart className="w-4 h-4 text-green-700" />
                        <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-green-700 text-[10px] font-semibold text-white">
                            3
                        </span>
                    </Link>

                    <Button
                        variant="outline"
                        className="px-3 py-1 text-xs md:px-4 md:py-1.5 border-green-700 text-green-700 hover:bg-green-50 hover:border-green-800"
                    >
                        Se connecter
                    </Button>
                </div>

                <button
                    onClick={toggleMobile}
                    className="md:hidden flex items-center justify-center p-2 rounded hover:bg-slate-100"
                >
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {mobileOpen && (
                <div className="md:hidden border-t bg-white shadow-sm">
                    <nav className="flex flex-col px-4 py-2 gap-1">
                        <NavLink to="/liste-produits" className={navLinkClasses} onClick={toggleMobile}>
                            Tous les produits
                        </NavLink>
                        <NavLink to="/styleguide" className={navLinkClasses} onClick={toggleMobile}>
                            Styleguide
                        </NavLink>
                        <Link
                            to="/panier"
                            className="flex items-center justify-between px-3 py-2 text-sm text-green-700 border rounded hover:bg-green-50"
                            onClick={toggleMobile}
                        >
                            Panier
                            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-green-700 text-[10px] text-white">
                                3
                            </span>
                        </Link>
                        <Button
                            variant="outline"
                            className="w-full text-sm py-2 mt-1 border-green-700 text-green-700 hover:bg-green-50 hover:border-green-800"
                        >
                            Se connecter
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    );
}
