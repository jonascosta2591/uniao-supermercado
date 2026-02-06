import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import InfoBadges from "./InfoBadges";

export default function HeroSection() {
  return (
    <section className="w-full min-h-screen bg-[#f5f1ed] pt-32 md:pt-40 relative">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Conteúdo Texto */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-gray-800">ECONOMIA</span>
              <br />
              <span className="text-yellow-600">DE VERDADE.</span>
              <br />
              <span className="text-gray-400">QUALIDADE</span>
              <br />
              <span className="text-yellow-600">SEMPRE!</span>
            </h1>

            <p className="text-gray-600 text-lg max-w-md">
              Lugar de compra barato é aqui!
              <br />
              Preços baixos todos os dias, produtos frescos e qualidade garantida.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full transition flex items-center gap-2 font-medium">
                <FaWhatsapp className="text-xl" />
                Fale Conosco
              </button>
              <Link
                href="/produtos"
                className="text-gray-700 hover:text-gray-900 font-medium transition"
              >
                Ver Ofertas
              </Link>
            </div>

            <p className="text-gray-400 italic text-sm mt-8">
              "Seu mercado de confiança"
            </p>
          </div>

          {/* Imagem Hero com Badges */}
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px]">
            <div className="absolute inset-0 bg-red-600 rounded-full opacity-20 blur-3xl"></div>
            <Image
              src="/hero.png"
              alt="Mercado"
              fill
              className="object-contain relative z-10"
              priority
            />
            <InfoBadges />
          </div>
        </div>
      </div>
    </section>
  );
}
