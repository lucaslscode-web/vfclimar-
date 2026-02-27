import React from 'react';
import { 
  Snowflake, 
  Wrench, 
  Droplets, 
  Settings, 
  Ruler, 
  ShoppingBag, 
  ClipboardCheck, 
  UserCheck, 
  Sparkles, 
  HeartHandshake, 
  Star, 
  Phone, 
  Clock, 
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/5551992643495?text=Olá, gostaria de solicitar um orçamento.";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#1A1A1A] font-sans selection:bg-[#D90429] selection:text-white">
      
      {/* --- HEADER / NAVBAR --- */}
      <header className="sticky top-0 z-50 bg-[#F7F7F7]/90 backdrop-blur-md border-b border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <Snowflake className="h-8 w-8 text-[#D90429]" />
              <span className="font-bold text-xl tracking-tight">VF Climatização</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#sobre" className="text-[#1A1A1A] hover:text-[#D90429] font-medium transition-colors">Sobre Nós</a>
              <a href="#servicos" className="text-[#1A1A1A] hover:text-[#D90429] font-medium transition-colors">Serviços</a>
              <a href="#diferenciais" className="text-[#1A1A1A] hover:text-[#D90429] font-medium transition-colors">Diferenciais</a>
              <a href="#depoimentos" className="text-[#1A1A1A] hover:text-[#D90429] font-medium transition-colors">Depoimentos</a>
            </nav>

            {/* CTA Button Desktop */}
            <div className="hidden md:flex">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-2.5 border border-[#D90429]/0 text-sm font-semibold rounded-md text-white bg-[#D90429] hover:bg-red-700 transition-colors duration-200 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Orçamento Rápido
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden">
              <button 
                onClick={toggleMenu}
                className="text-[#1A1A1A] hover:text-[#D90429] focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#F7F7F7] border-b border-[#EAEAEA]">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#sobre" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-[#1A1A1A] hover:bg-[#EAEAEA] hover:text-[#D90429]">Sobre Nós</a>
              <a href="#servicos" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-[#1A1A1A] hover:bg-[#EAEAEA] hover:text-[#D90429]">Serviços</a>
              <a href="#diferenciais" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-[#1A1A1A] hover:bg-[#EAEAEA] hover:text-[#D90429]">Diferenciais</a>
              <a href="#depoimentos" onClick={toggleMenu} className="block px-3 py-2 rounded-md text-base font-medium text-[#1A1A1A] hover:bg-[#EAEAEA] hover:text-[#D90429]">Depoimentos</a>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center px-4 py-3 border border-[#D90429]/0 text-base font-medium rounded-md text-white bg-[#D90429] hover:bg-red-700 transition-colors duration-200"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Solicitar Orçamento
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative bg-[#F7F7F7] overflow-hidden">
        {/* Subtle background pattern or image overlay */}
        <div className="absolute inset-0 z-0 opacity-5">
          <img 
            src="https://picsum.photos/seed/office/1920/1080?blur=2" 
            alt="Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="pt-20 pb-24 md:pt-32 md:pb-40 flex flex-col items-center text-center">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAEAEA] text-[#1A1A1A] text-sm font-medium mb-8">
              <ShieldCheck className="w-4 h-4 mr-2 text-[#D90429]" />
              Especialistas em Conforto Térmico
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl mb-6 leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                Climatização de Alto Padrão para o seu
              </span>{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D90429] to-red-500 animate-glow-pulse inline-block">
                Conforto
              </span>
            </h1>
            
            <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mb-10">
              Instalação, manutenção e higienização com foco absoluto em qualidade, segurança e eficiência. Não deixe o clima ditar o seu bem-estar.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 border border-[#D90429]/0 text-lg font-bold rounded-md text-white bg-[#D90429] hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Solicitar Orçamento
                <ChevronRight className="ml-2 w-5 h-5" />
              </a>
              <a 
                href="#servicos"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#EAEAEA] text-lg font-semibold rounded-md text-[#1A1A1A] bg-transparent hover:bg-[#EAEAEA] transition-colors"
              >
                Conhecer Serviços
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO INSTITUCIONAL ("A VF Climatização") */}
      <section id="sobre" className="py-20 bg-white border-y border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <img 
                src="https://picsum.photos/seed/ac/800/600" 
                alt="Equipe VF Climatização trabalhando" 
                className="rounded-2xl shadow-xl object-cover w-full h-[400px]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-[#1A1A1A] mb-6">A VF Climatização</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Gerenciada por <strong>Vinicius Farias</strong>, a VF Climatização nasceu com um propósito claro: elevar o padrão dos serviços de ar-condicionado. 
                Não somos apenas instaladores; somos especialistas em criar ambientes perfeitamente climatizados.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Nosso compromisso inegociável é com a <strong>qualidade, segurança e o conforto térmico</strong> dos nossos clientes. Cada projeto é executado com precisão técnica e acabamento impecável.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <ShieldCheck className="w-6 h-6 text-[#D90429]" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-base font-bold text-[#1A1A1A]">Segurança</h3>
                    <p className="mt-1 text-sm text-gray-500">Normas técnicas rigorosas.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <Star className="w-6 h-6 text-[#D90429]" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-base font-bold text-[#1A1A1A]">Qualidade</h3>
                    <p className="mt-1 text-sm text-gray-500">Acabamento premium.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NOSSOS SERVIÇOS */}
      <section id="servicos" className="py-24 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">Nossos Serviços</h2>
            <p className="text-lg text-gray-600">
              Soluções completas para garantir o clima perfeito na sua casa ou empresa, sempre com excelência técnica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group">
              <div className="w-14 h-14 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] transition-colors duration-200 rounded-xl flex items-center justify-center mb-6">
                <Wrench className="w-7 h-7 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">Instalação</h3>
              <p className="text-gray-600">Instalação profissional de aparelhos Split, Inverter e Multi Split com acabamento impecável e garantia.</p>
            </div>

            {/* Card 2 */}
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group">
              <div className="w-14 h-14 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] transition-colors duration-200 rounded-xl flex items-center justify-center mb-6">
                <Droplets className="w-7 h-7 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">Higienização</h3>
              <p className="text-gray-600">Limpeza profunda e sanitização completa para eliminar fungos, bactérias e odores, protegendo sua saúde.</p>
            </div>

            {/* Card 3 */}
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group">
              <div className="w-14 h-14 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] transition-colors duration-200 rounded-xl flex items-center justify-center mb-6">
                <Settings className="w-7 h-7 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">Manutenção</h3>
              <p className="text-gray-600">Manutenção preventiva e corretiva para garantir a máxima eficiência e prolongar a vida útil do seu equipamento.</p>
            </div>

            {/* Card 4 */}
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group">
              <div className="w-14 h-14 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] transition-colors duration-200 rounded-xl flex items-center justify-center mb-6">
                <Ruler className="w-7 h-7 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">Pré-instalação</h3>
              <p className="text-gray-600">Infraestrutura completa durante obras ou reformas, deixando tudo pronto e embutido para receber os aparelhos.</p>
            </div>

            {/* Card 5 */}
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group">
              <div className="w-14 h-14 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] transition-colors duration-200 rounded-xl flex items-center justify-center mb-6">
                <ShoppingBag className="w-7 h-7 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">Venda de Equipamentos</h3>
              <p className="text-gray-600">Consultoria e venda das melhores marcas do mercado, dimensionando a capacidade exata para o seu ambiente.</p>
            </div>
            
            {/* CTA Card */}
            <div className="bg-[#1A1A1A] p-8 rounded-2xl shadow-sm flex flex-col justify-center items-center text-center">
              <h3 className="text-xl font-bold text-white mb-4">Precisa de outro serviço?</h3>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 border border-[#D90429]/0 text-sm font-bold rounded-md text-white bg-[#D90429] hover:bg-red-700 transition-colors duration-200 w-full"
              >
                Fale com a gente
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DIFERENCIAIS ("Por que escolher a VF?") */}
      <section id="diferenciais" className="py-24 bg-white border-y border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">Por que escolher a VF?</h2>
            <p className="text-lg text-gray-600">
              Nosso método de trabalho foi desenhado para oferecer a melhor experiência, do primeiro contato à entrega do serviço.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] group-hover:border-[#D90429] group-focus:border-[#D90429] group-active:border-[#D90429] transition-colors duration-200 rounded-full flex items-center justify-center mb-6 border border-[#EAEAEA]">
                <ClipboardCheck className="w-8 h-8 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">Avaliação Técnica</h3>
              <p className="text-gray-600 text-sm">Dimensionamento preciso para garantir a eficiência energética e o conforto ideal.</p>
            </div>

            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] group-hover:border-[#D90429] group-focus:border-[#D90429] group-active:border-[#D90429] transition-colors duration-200 rounded-full flex items-center justify-center mb-6 border border-[#EAEAEA]">
                <UserCheck className="w-8 h-8 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">Equipe Profissional</h3>
              <p className="text-gray-600 text-sm">Técnicos altamente capacitados, uniformizados e em constante atualização.</p>
            </div>

            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] group-hover:border-[#D90429] group-focus:border-[#D90429] group-active:border-[#D90429] transition-colors duration-200 rounded-full flex items-center justify-center mb-6 border border-[#EAEAEA]">
                <Sparkles className="w-8 h-8 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">Atendimento Limpo</h3>
              <p className="text-gray-600 text-sm">Cuidado extremo com o seu imóvel. Deixamos o ambiente exatamente como encontramos.</p>
            </div>

            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#F7F7F7] group-hover:bg-[#D90429] group-focus:bg-[#D90429] group-active:bg-[#D90429] group-hover:border-[#D90429] group-focus:border-[#D90429] group-active:border-[#D90429] transition-colors duration-200 rounded-full flex items-center justify-center mb-6 border border-[#EAEAEA]">
                <HeartHandshake className="w-8 h-8 text-[#D90429] group-hover:text-white group-focus:text-white group-active:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">Foco no Cliente</h3>
              <p className="text-gray-600 text-sm">Transparência, pontualidade e respeito. Sua satisfação é a nossa principal métrica.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROVA SOCIAL (Depoimentos) */}
      <section id="depoimentos" className="py-24 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">O que dizem nossos clientes</h2>
            <p className="text-lg text-gray-600">
              A confiança de quem já experimentou o padrão VF Climatização.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Depoimento 1 */}
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group">
              <div className="flex text-[#1A1A1A] group-hover:text-[#D90429] group-focus:text-[#D90429] group-active:text-[#D90429] transition-colors duration-200 mb-4">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-gray-700 italic mb-6">
                "Serviço impecável! O Vinicius e sua equipe foram extremamente ágeis na instalação. O que mais me impressionou foi o cuidado com a limpeza, não deixaram um pingo de sujeira no apartamento."
              </p>
              <div className="font-bold text-[#1A1A1A]">- Marcelo S.</div>
            </div>

            {/* Depoimento 2 */}
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group">
              <div className="flex text-[#1A1A1A] group-hover:text-[#D90429] group-focus:text-[#D90429] group-active:text-[#D90429] transition-colors duration-200 mb-4">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-gray-700 italic mb-6">
                "Contratei para a higienização de dois aparelhos que estavam com mau cheiro. O resultado foi fantástico. Parecem novos! Atendimento muito profissional e pontual."
              </p>
              <div className="font-bold text-[#1A1A1A]">- Camila R.</div>
            </div>

            {/* Depoimento 3 */}
            <div tabIndex={0} className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#D90429]/0 hover:border-[#D90429] focus:border-[#D90429] active:border-[#D90429] focus:outline-none cursor-pointer transition-all duration-200 active:scale-[0.98] active:shadow-sm group">
              <div className="flex text-[#1A1A1A] group-hover:text-[#D90429] group-focus:text-[#D90429] group-active:text-[#D90429] transition-colors duration-200 mb-4">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-gray-700 italic mb-6">
                "Fizeram toda a pré-instalação durante a reforma da minha casa e depois voltaram para instalar as máquinas. Acabamento de primeira linha, sem fios ou tubos aparentes. Recomendo de olhos fechados."
              </p>
              <div className="font-bold text-[#1A1A1A]">- Fernando T.</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ATENDIMENTO E CONTATO */}
      <section className="py-20 bg-white border-y border-[#EAEAEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7F7F7] rounded-3xl p-8 md:p-12 border border-[#EAEAEA]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[#1A1A1A] mb-6">Informações de Contato</h2>
                <p className="text-gray-600 mb-8">
                  Estamos prontos para atender você com agilidade. Entre em contato para dúvidas ou orçamentos.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <Phone className="w-6 h-6 text-[#D90429]" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-bold text-[#1A1A1A]">WhatsApp / Telefone</h3>
                      <p className="mt-1 text-gray-600 text-lg">+55 51 99264-3495</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <Clock className="w-6 h-6 text-[#D90429]" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-bold text-[#1A1A1A]">Horário de Atendimento</h3>
                      <p className="mt-1 text-gray-600">Segunda a Sexta: 08:30 às 12:00 – 13:30 às 18:00</p>
                      <p className="text-gray-600">Sábado: 08:30 às 12:00</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center md:justify-end">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-col items-center justify-center p-8 border border-[#D90429]/0 rounded-2xl bg-[#D90429] hover:bg-red-700 transition-colors duration-200 w-full max-w-sm text-center shadow-md"
                >
                  <MessageCircle className="w-12 h-12 text-white mb-4" />
                  <span className="text-xl font-bold text-white mb-2">Chamar no WhatsApp</span>
                  <span className="text-white/80 text-sm">Resposta rápida em horário comercial</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CHAMADA PARA AÇÃO (CTA) FINAL */}
      <section className="py-24 bg-[#1A1A1A] relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-[#D90429] rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-[#D90429] rounded-full opacity-20 blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Não passe calor (nem frio).
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Garanta o conforto térmico da sua família ou equipe com quem entende do assunto. Agende uma avaliação técnica hoje mesmo.
          </p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 border border-[#D90429]/0 text-xl font-bold rounded-md text-white bg-[#D90429] hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <MessageCircle className="w-6 h-6 mr-3" />
            Falar com um Especialista
          </a>
        </div>
      </section>

      {/* 8. RODAPÉ (FOOTER) */}
      <footer className="bg-[#F7F7F7] border-t border-[#EAEAEA] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Snowflake className="h-6 w-6 text-[#D90429]" />
                <span className="font-bold text-xl tracking-tight text-[#1A1A1A]">VF Climatização</span>
              </div>
              <p className="text-gray-600 mb-6 max-w-xs">
                Especialistas em instalação, manutenção e higienização de ar-condicionado. Qualidade e conforto térmico para você.
              </p>
            </div>

            {/* Links Rápidos */}
            <div>
              <h3 className="font-bold text-[#1A1A1A] mb-6 uppercase tracking-wider text-sm">Links Rápidos</h3>
              <ul className="space-y-3">
                <li><a href="#sobre" className="text-gray-600 hover:text-[#D90429] transition-colors">Sobre a Empresa</a></li>
                <li><a href="#servicos" className="text-gray-600 hover:text-[#D90429] transition-colors">Nossos Serviços</a></li>
                <li><a href="#diferenciais" className="text-gray-600 hover:text-[#D90429] transition-colors">Diferenciais</a></li>
                <li><a href="#depoimentos" className="text-gray-600 hover:text-[#D90429] transition-colors">Depoimentos</a></li>
              </ul>
            </div>

            {/* Contato */}
            <div>
              <h3 className="font-bold text-[#1A1A1A] mb-6 uppercase tracking-wider text-sm">Contato</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-3 text-[#D90429]" />
                  +55 51 99264-3495
                </li>
                <li className="flex items-start text-gray-600">
                  <Clock className="w-4 h-4 mr-3 mt-1 text-[#D90429]" />
                  <span>
                    Seg - Sex: 08:30 às 18:00<br/>
                    Sáb: 08:30 às 12:00
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#EAEAEA] pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} VF Climatização. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-xs">
              Responsável: Vinicius Farias
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
