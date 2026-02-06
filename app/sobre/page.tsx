import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaAward, FaUsers, FaHeart, FaLeaf } from "react-icons/fa";

export default function SobrePage() {
  const values = [
    {
      icon: <FaAward className="text-4xl text-yellow-600" />,
      title: "Qualidade",
      description: "Produtos selecionados com rigor e frescor garantido todos os dias",
    },
    {
      icon: <FaUsers className="text-4xl text-blue-600" />,
      title: "Atendimento",
      description: "Equipe dedicada e pronta para atender você com excelência",
    },
    {
      icon: <FaHeart className="text-4xl text-red-600" />,
      title: "Compromisso",
      description: "Mais de 30 anos servindo a comunidade com dedicação",
    },
    {
      icon: <FaLeaf className="text-4xl text-green-600" />,
      title: "Sustentabilidade",
      description: "Valorizamos produtos locais e práticas sustentáveis",
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-32 md:pt-20 min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-yellow-50 to-orange-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                  Sobre <span className="text-yellow-600">Nossa História</span>
                </h1>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Há mais de 30 anos, iniciamos nossa jornada com um sonho
                  simples: oferecer produtos de qualidade com preços justos para
                  nossa comunidade. Hoje, somos referência em Ceres - GO,
                  atendendo milhares de famílias com dedicação e carinho.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Nossa missão é proporcionar uma experiência de compra única,
                  onde qualidade, economia e atendimento humanizado se encontram.
                  Cada cliente é parte da nossa família.
                </p>
              </div>

              <div className="relative h-[800] md:h-[600px] rounded-3xl overflow-hidden ">
                <Image
                  src="/hero.png"
                  alt="Nossa Loja"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Números Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="text-5xl font-bold text-yellow-600 mb-2">30+</p>
                <p className="text-gray-600 font-medium">Anos de Experiência</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-bold text-yellow-600 mb-2">5000+</p>
                <p className="text-gray-600 font-medium">Clientes Satisfeitos</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-bold text-yellow-600 mb-2">500+</p>
                <p className="text-gray-600 font-medium">Produtos Disponíveis</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-bold text-yellow-600 mb-2">100%</p>
                <p className="text-gray-600 font-medium">Qualidade Garantida</p>
              </div>
            </div>
          </div>
        </section>

        {/* Valores Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Nossos Valores
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Princípios que guiam nosso trabalho e relacionamento com você
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Missão, Visão e Valores */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-yellow-50 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Nossa Missão
                </h3>
                <p className="text-gray-700">
                  Oferecer produtos de qualidade com preços acessíveis,
                  proporcionando uma experiência de compra excepcional para toda
                  a família.
                </p>
              </div>

              <div className="text-center p-8 bg-blue-50 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Nossa Visão
                </h3>
                <p className="text-gray-700">
                  Ser o mercado de referência na região, reconhecido pela
                  qualidade, variedade e atendimento diferenciado.
                </p>
              </div>

              <div className="text-center p-8 bg-green-50 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Nossos Valores
                </h3>
                <p className="text-gray-700">
                  Ética, transparência, respeito ao cliente, compromisso com a
                  qualidade e responsabilidade social.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-yellow-500 to-yellow-600">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Venha nos conhecer pessoalmente!
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Estamos localizados no centro de Ceres - GO, prontos para atender
              você e sua família.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contato"
                className="bg-white text-yellow-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition"
              >
                Entre em Contato
              </a>
              <a
                href="/produtos"
                className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition"
              >
                Ver Produtos
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
