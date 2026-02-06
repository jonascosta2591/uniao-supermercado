import Link from "next/link";
import { FaShoppingCart, FaLeaf, FaTags, FaClock } from "react-icons/fa";

export default function FeaturesSection() {
  const features = [
    {
      icon: <FaShoppingCart className="text-4xl text-yellow-600" />,
      title: "Compre Online",
      description: "Faça seu pedido por aqui e receba em casa com rapidez e segurança",
    },
    {
      icon: <FaLeaf className="text-4xl text-green-600" />,
      title: "Produtos Frescos",
      description: "Frutas, verduras e carnes selecionadas diariamente para você",
    },
    {
      icon: <FaTags className="text-4xl text-red-600" />,
      title: "Ofertas Diárias",
      description: "Promoções imperdíveis todos os dias com os melhores preços da região",
    },
    {
      icon: <FaClock className="text-4xl text-blue-600" />,
      title: "Horário Estendido",
      description: "Aberto de segunda a sábado para sua comodidade",
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Por que escolher nosso mercado?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Mais de 30 anos servindo a comunidade com qualidade, preço justo e atendimento diferenciado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Primeira compra? Ganhe 10% de desconto!
          </h3>
          <p className="text-white/90 mb-6 text-lg">
            Use o cupom BEMVINDO na sua primeira compra
          </p>
          <Link
            href="/produtos"
            className="inline-block bg-white text-yellow-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition"
          >
            Aproveitar Oferta
          </Link>
        </div>
      </div>
    </section>
  );
}
