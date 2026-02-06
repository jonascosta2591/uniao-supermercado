"use client";

import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaShoppingCart } from "react-icons/fa";
import { BsChatDots } from "react-icons/bs";
import { HiMenu, HiX } from "react-icons/hi";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { getTotalItems } = useCart();
  const cartItems = getTotalItems();

  return (
    <>
      <header className="w-full fixed top-0 left-0 z-50 backdrop-blur-md">
        {/* Barra superior */}
        <div className="bg-yellow-600/90 text-white py-2 px-4">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs md:text-sm gap-2">
            <div className="flex gap-4">
              <span className="hidden md:block">
                Seg-Sex: 7:30h às 18h | Sáb: 4h às 19h
              </span>
            </div>
            <div className="flex flex-wrap gap-3 md:gap-4 items-center justify-center">
              <span className="flex items-center gap-1">
                <FaPhone /> (62) 5323-1958
              </span>
              <span className="flex items-center gap-1">
                <FaWhatsapp /> WhatsApp
              </span>
              <span className="flex items-center gap-1">
                <FaMapMarkerAlt /> Centro, Ceres - GO
              </span>
            </div>
          </div>
        </div>

        {/* Menu principal */}
        <nav className="bg-white/80 backdrop-blur-md shadow-md py-4 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center cursor-pointer">
              <Image
                src="/Logo.png"
                alt="Logo"
                width={150}
                height={60}
                className="h-11 md:h-16 w-auto"
              />
            </Link>

            {/* Menu Desktop */}
            <ul className="hidden lg:flex gap-8 items-center">
              <li>
                <a
                  href="/"
                  className="text-yellow-600 hover:text-yellow-900 transition"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="/sobre"
                  className="text-yellow-600 hover:text-yellow-900 transition"
                >
                  Sobre a empresa
                </a>
              </li>
              <li>
                <Link
                  href="/produtos"
                  className="text-yellow-600 hover:text-yellow-900 transition"
                >
                  Comprar online
                </Link>
              </li>
              <li>
                <a
                  href="#galeria"
                  className="text-yellow-600 hover:text-yellow-900 transition"
                >
                  Galeria
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-yellow-600 hover:text-yellow-900 transition"
                >
                  Contato
                </a>
              </li>
              <li>
                <a
                  href="#trabalhe"
                  className="text-yellow-600 hover:text-yellow-900 transition"
                >
                  Trabalhe conosco
                </a>
              </li>
            </ul>

            {/* Carrinho e Botão Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Carrinho de Compras */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-yellow-600 cursor-pointer hover:text-yellow-900 transition"
              >
                <FaShoppingCart className="text-2xl" />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </button>

              {/* Botão Fale Conosco */}
              <button className="bg-red-600 cursor-pointer hover:bg-red-700 text-white px-6 py-2 rounded-full transition flex items-center gap-2">
                <BsChatDots />
                Fale Conosco
              </button>
            </div>

            {/* Carrinho e Menu Mobile */}
            <div className="lg:hidden flex items-center gap-4">
              {/* Carrinho Mobile */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-yellow-600"
              >
                <FaShoppingCart className="text-xl" />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </button>

              {/* Botão Menu Mobile */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-2xl text-yellow-600"
              >
                {isMenuOpen ? <HiX /> : <HiMenu />}
              </button>
            </div>
          </div>

          {/* Menu Mobile */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pb-4">
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="#inicio"
                    className="block text-yellow-600 hover:text-yellow-900 transition"
                  >
                    Início
                  </a>
                </li>
                <li>
                  <a
                    href="#diferencial"
                    className="block text-yellow-600 hover:text-yellow-900 transition"
                  >
                    A empresa
                  </a>
                </li>
                <li>
                  <Link
                    href="/produtos"
                    className="block text-yellow-600 hover:text-yellow-900 transition"
                  >
                    Comprar online
                  </Link>
                </li>
                <li>
                  <a
                    href="#galeria"
                    className="block text-yellow-600 hover:text-yellow-900 transition"
                  >
                    Galeria
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="block text-yellow-600 hover:text-yellow-900 transition"
                  >
                    Contato
                  </a>
                </li>
                <li>
                  <a
                    href="#trabalhe"
                    className="block text-yellow-600 hover:text-yellow-900 transition"
                  >
                    Trabalhe conosco
                  </a>
                </li>
              </ul>
              <button className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition flex items-center justify-center gap-2">
                <BsChatDots />
                Fale Conosco
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
