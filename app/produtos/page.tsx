"use client";

import { useState } from "react";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { useCart } from "../context/CartContext";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
}

export default function ProdutosPage() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const { addToCart } = useCart();

  const categories = [
    "Todos",
    "Frutas",
    "Verduras",
    "Legumes",
    "Carnes",
    "Laticínios",
    "Padaria",
  ];

  const products: Product[] = [
    {
      id: 1,
      name: "Banana Prata",
      category: "Frutas",
      price: 4.99,
      unit: "kg",
      image: "/Banana.png",
    },
    {
      id: 2,
      name: "Banana Nanica",
      category: "Frutas",
      price: 3.99,
      unit: "kg",
      image: "/Banana.png",
    },
    {
      id: 3,
      name: "Banana da Terra",
      category: "Frutas",
      price: 5.49,
      unit: "kg",
      image: "/Banana.png",
    },
    {
      id: 4,
      name: "Alface Crespa",
      category: "Verduras",
      price: 2.99,
      unit: "unidade",
      image: "/Banana.png",
    },
    {
      id: 5,
      name: "Tomate",
      category: "Legumes",
      price: 6.99,
      unit: "kg",
      image: "/Banana.png",
    },
    {
      id: 6,
      name: "Cenoura",
      category: "Legumes",
      price: 3.49,
      unit: "kg",
      image: "/Banana.png",
    },
    {
      id: 7,
      name: "Leite Integral",
      category: "Laticínios",
      price: 4.89,
      unit: "litro",
      image: "/Banana.png",
    },
    {
      id: 8,
      name: "Pão Francês",
      category: "Padaria",
      price: 12.99,
      unit: "kg",
      image: "/Banana.png",
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "Todos" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      unit: product.unit,
    });
  };

  return (
    <>
      <Header />
      <main className="pt-32 md:pt-40 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Título e Busca */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Nossos Produtos
            </h1>
            <div className="relative max-w-md">
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-600"
              />
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Categorias */}
          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-3 pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition ${
                    selectedCategory === category
                      ? "bg-yellow-600 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Produtos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative h-48 bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-4 group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-xs text-gray-500 uppercase">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-yellow-600">
                        R$ {product.price.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-500">por {product.unit}</p>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-yellow-600 cursor-pointer hover:bg-yellow-700 text-white p-3 rounded-full transition"
                    >
                      <FaShoppingCart />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mensagem quando não há produtos */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                Nenhum produto encontrado.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
