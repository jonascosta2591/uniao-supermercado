import { FaStar, FaTruck } from "react-icons/fa";

export default function InfoBadges() {
  return (
    <div className="absolute top-20 right-10 md:top-32 md:right-20 z-20 space-y-6">
      {/* Badge 1 - Anos de Excelência */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-4 max-w-[200px] animate-float">
        <p className="text-gray-600 text-sm font-medium">
          +30 anos de excelência
        </p>
      </div>

      {/* Badge 2 - Entrega Rápida */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-4 flex items-start gap-3 max-w-[250px]">
        <div className="bg-red-100 rounded-full p-3 flex-shrink-0">
          <FaTruck className="text-red-600 text-xl" />
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-sm">Entrega rápida</h3>
          <p className="text-gray-600 text-xs mt-1">
            Receba suas compras no conforto de casa
          </p>
        </div>
      </div>

      {/* Badge 3 - Produtos Frescos */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-4 flex items-start gap-3 max-w-[250px]">
        <div className="bg-yellow-100 rounded-full p-3 flex-shrink-0">
          <FaStar className="text-yellow-600 text-xl" />
        </div>
        <div>
          <h3 className="font-bold text-gray-800 text-sm">Produtos frescos</h3>
          <p className="text-gray-600 text-xs mt-1">
            Qualidade garantida todos os dias
          </p>
        </div>
      </div>
    </div>
  );
}
