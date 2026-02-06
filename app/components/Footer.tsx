import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        {/* Seção Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Lado Esquerdo - CTA */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              VAMOS FAZER
              <br />
              <span className="text-yellow-500">SUAS COMPRAS?</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-md">
              Entre em contato para fazer seu pedido, tirar dúvidas ou conhecer
              melhor nossos produtos e ofertas.
            </p>
            <Link
              href="/produtos"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition"
            >
              <FaWhatsapp className="text-xl" />
              Comprar Agora
            </Link>
          </div>

          {/* Lado Direito - Informações de Contato */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* WhatsApp */}
            <div className="flex items-start gap-3">
              <div className="bg-yellow-600 p-3 rounded-full">
                <FaWhatsapp className="text-xl" />
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase">WhatsApp</p>
                <p className="font-semibold">(62) 9 9971-8004</p>
              </div>
            </div>

            {/* Telefone */}
            <div className="flex items-start gap-3">
              <div className="bg-yellow-600 p-3 rounded-full">
                <FaPhone className="text-xl" />
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase">Telefone</p>
                <p className="font-semibold">(62) 3323-1916</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <div className="bg-yellow-600 p-3 rounded-full">
                <FaEnvelope className="text-xl" />
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase">E-mail</p>
                <p className="font-semibold text-sm break-all">
                  contato@mercado.com.br
                </p>
              </div>
            </div>

            {/* Endereço */}
            <div className="flex items-start gap-3">
              <div className="bg-yellow-600 p-3 rounded-full">
                <FaMapMarkerAlt className="text-xl" />
              </div>
              <div>
                <p className="text-gray-400 text-sm uppercase">Endereço</p>
                <p className="font-semibold text-sm">
                  R. São Patrício, 89 - Centro, Ceres - GO
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Linha Divisória */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/Logo.png"
                alt="Logo"
                width={150}
                height={60}
                className="h-12 w-auto opacity-80"
              />
            </div>

            {/* Copyright */}
            <p className="text-gray-400 text-sm text-center">
              © 2024 Mercado. Todos os direitos reservados.
            </p>

            {/* Créditos */}
            <p className="text-gray-500 text-xs italic">
              Feito com ❤️ para você
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
