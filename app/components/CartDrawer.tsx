"use client";

import { useCart } from "../context/CartContext";
import Image from "next/image";
import { FaTrash, FaPlus, FaMinus, FaTimes } from "react-icons/fa";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } =
    useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full md:w-[400px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold text-gray-800">Meu Carrinho</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            <FaTimes />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p className="text-gray-500 text-lg mb-2">
                Seu carrinho está vazio
              </p>
              <p className="text-gray-400 text-sm">
                Adicione produtos para começar
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-gray-50 rounded-lg p-3"
                >
                  {/* Image */}
                  <div className="relative w-20 h-20 flex-shrink-0 bg-white rounded-lg">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 text-sm truncate">
                      {item.name}
                    </h3>
                    <p className="text-yellow-600 font-bold text-lg">
                      R$ {item.price.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500">por {item.unit}</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 w-7 h-7 rounded-full flex items-center justify-center transition"
                      >
                        <FaMinus className="text-xs" />
                      </button>
                      <span className="font-semibold text-gray-800 w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="bg-yellow-600 hover:bg-yellow-700 text-white w-7 h-7 rounded-full flex items-center justify-center transition"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 transition self-start"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}

              {/* Clear Cart Button */}
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="w-full text-red-600 hover:text-red-700 text-sm font-medium py-2 transition"
                >
                  Limpar Carrinho
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t p-4 space-y-4">
            {/* Total */}
            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium">Total:</span>
              <span className="text-2xl font-bold text-yellow-600">
                R$ {getTotalPrice().toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-full font-bold transition">
              Finalizar Pedido
            </button>
          </div>
        )}
      </div>
    </>
  );
}
