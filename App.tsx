import React, { useState } from 'react';
import { Menu, X, CheckCircle2, PlayCircle, Facebook, Instagram, Linkedin, Quote } from 'lucide-react';
import { PROPOSALS, ACHIEVEMENTS, CANDIDATE_INFO } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-green-200">
      
      {/* Navigation */}
      <nav className="fixed w-full z-40 bg-white/90 backdrop-blur-md border-b border-green-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo linked to Home */}
            <a href="#home" className="flex-shrink-0 flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                C
              </div>
              <span className="font-bold text-xl tracking-tight text-green-800">Claudiomara<span className="text-green-500">Higino</span></span>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-sm font-medium hover:text-green-600 transition">Início</a>
              <a href="#about" className="text-sm font-medium hover:text-green-600 transition">Quem é Claudiomara</a>
              <a href="#achievements" className="text-sm font-medium hover:text-green-600 transition">Histórico</a>
              <a href="#proposals" className="text-sm font-medium hover:text-green-600 transition">Propostas</a>
              <a href="#gallery" className="text-sm font-medium hover:text-green-600 transition">Galeria</a>
              <a 
                href="#vote" 
                className="bg-green-600 text-white px-5 py-2 rounded-full font-bold text-sm shadow-md hover:bg-green-700 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                Vote na Claudiomara
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-green-800 hover:text-green-600">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top-5 shadow-xl">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
              <a href="#home" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md w-full text-center">Início</a>
              <a href="#about" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md w-full text-center">Quem é Claudiomara</a>
              <a href="#achievements" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md w-full text-center">Histórico</a>
              <a href="#proposals" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md w-full text-center">Propostas</a>
              <a href="#gallery" onClick={toggleMenu} className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-md w-full text-center">Galeria</a>
              <a href="#vote" onClick={toggleMenu} className="block px-3 py-2 text-base font-bold text-green-700 bg-green-50 hover:bg-green-100 rounded-md w-full text-center mt-2">Vote na Claudiomara</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-100/50 rounded-full blur-3xl z-0"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-green-200/40 rounded-full blur-3xl z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-12 lg:mb-0 text-center lg:text-left">
              <div className="inline-block px-4 py-1.5 bg-green-100 text-green-700 font-bold rounded-full text-sm mb-6 border border-green-200">
                Eleições CIPA 2026
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Por uma empresa <span className="text-green-600">mais segura</span> para todos.
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {CANDIDATE_INFO.slogan}. A experiência de quem já fez, com a energia para fazer muito mais.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="#proposals" className="px-8 py-4 bg-green-600 text-white rounded-xl font-bold text-lg shadow-xl shadow-green-600/20 hover:bg-green-700 hover:-translate-y-1 transition-all text-center">
                  Conheça as Propostas
                </a>
                <a href="#gallery" className="px-8 py-4 bg-white text-green-700 border-2 border-green-100 rounded-xl font-bold text-lg hover:border-green-600 hover:bg-green-50 transition-all flex items-center justify-center gap-2">
                  <PlayCircle size={20} />
                  Ver Vídeo da Campanha
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-tr from-green-200 to-slate-200 rounded-3xl overflow-hidden shadow-2xl relative">
                {/* Placeholder Image */}
                <img 
                  src="https://picsum.photos/id/64/800/1000" 
                  alt="Claudiomara Higino" 
                  className="w-full h-full object-cover mix-blend-overlay opacity-60"
                />
                 {/* Fallback overlay to ensure it looks like a person container */}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                      src="images\Image.jfif"
                      alt="Candidata Claudiomara"
                      className="w-full h-full object-cover absolute inset-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 text-white">
                        <p className="text-3xl font-bold">{CANDIDATE_INFO.name}</p>
                        <p className="opacity-90 font-medium text-green-300">Vote Consciente</p>
                    </div>
                 </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-green-50 max-w-xs hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-lg">Compromisso</p>
                    <p className="text-sm text-slate-500">Resultados comprovados na gestão atual.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
             <h2 className="text-3xl font-bold text-slate-900 mb-6">Quem é Claudiomara?</h2>
             <div className="relative">
               <Quote className="absolute -top-4 -left-4 text-green-200 w-12 h-12 -z-10" />
               <p className="text-xl text-slate-600 italic leading-relaxed">
                  "{CANDIDATE_INFO.bio}"
               </p>
             </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-green-600 font-semibold tracking-wide uppercase text-sm mb-2">Histórico</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">O que já fizemos juntos</h3>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Não é promessa, é trabalho realizado. Veja os impactos da minha atuação na gestão atual.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {ACHIEVEMENTS.map((item) => (
              <div key={item.id} className="bg-white p-8 rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-shadow">
                <div className="text-5xl font-extrabold text-green-100 mb-4">{item.year}</div>
                <h4 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h4>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposals Section */}
      <section id="proposals" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1/2 bg-slate-50 -z-10 skew-y-3"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-green-600 font-semibold tracking-wide uppercase text-sm mb-2">Plano de Ação 2026</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Propostas para o Futuro</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROPOSALS.map((prop) => {
              const Icon = prop.icon;
              return (
                <div key={prop.id} className="group bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:border-green-500 transition-colors">
                  <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                    <Icon size={28} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">{prop.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{prop.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Multimedia Section */}
      <section id="gallery" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Video Area */}
            <div className="lg:w-2/3">
              <h3 className="text-2xl font-bold mb-6">Mensagem da Candidata</h3>
              <a 
                href="https://youtube.com/shorts/HKCU8Ra7s90?si=I9vURVtv5MUvuYkA" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block aspect-video bg-slate-800 rounded-2xl overflow-hidden relative group cursor-pointer border border-slate-700"
              >
                <img 
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                  alt="Video thumbnail" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-600/30 group-hover:scale-110 transition-transform">
                    <PlayCircle size={40} className="ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black/80 to-transparent w-full">
                  <p className="font-bold text-lg">Por que votar na Claudiomara?</p>
                  <p className="text-sm text-slate-300">Assistir no YouTube</p>
                </div>
              </a>
            </div>

            {/* Photo Grid */}
            <div className="lg:w-1/3 flex flex-col gap-4">
              <h3 className="text-2xl font-bold mb-2">Dia a Dia</h3>
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="bg-slate-800 rounded-xl overflow-hidden h-40 lg:h-auto">
                    <img src="images\foto1.jfif" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Inspeção" />
                </div>
                <div className="bg-slate-800 rounded-xl overflow-hidden h-40 lg:h-auto">
                    <img src="images\foto2.jfif" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Reunião" />
                </div>
                <div className="bg-slate-800 rounded-xl overflow-hidden col-span-2 h-40 lg:h-auto">
                    <img src="images\foto3.jfif" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Palestra" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <footer id="vote" className="bg-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Votação: 22/01/2026 a 23/01/2026</h2>
          <p className="text-green-200 text-xl mb-12 max-w-2xl mx-auto">
            Sua participação é fundamental para construirmos um ambiente de trabalho mais seguro e acolhedor.
          </p>
          
          <div className="inline-block bg-white text-green-900 p-8 px-12 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300 border-4 border-green-600/20">
            <p className="text-sm font-bold uppercase tracking-widest text-green-600 mb-4">Para CIPA 2026</p>
            <div className="text-4xl md:text-5xl font-black mb-2 tracking-tight text-slate-800">{CANDIDATE_INFO.name}</div>
            <div className="text-green-600 font-bold text-lg">Seu voto de confiança</div>
          </div>

          <div className="mt-16 flex justify-center gap-6">
            <a href="#" className="p-3 bg-green-700 rounded-full hover:bg-green-600 transition"><Facebook size={24} /></a>
            <a href="#" className="p-3 bg-green-700 rounded-full hover:bg-green-600 transition"><Instagram size={24} /></a>
            <a href="#" className="p-3 bg-green-700 rounded-full hover:bg-green-600 transition"><Linkedin size={24} /></a>
          </div>
          
          <div className="mt-12 text-sm text-green-400 border-t border-green-700 pt-8">
            &copy; 2025 Campanha Claudiomara Higino. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;