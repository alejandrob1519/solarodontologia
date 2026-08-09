import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="absolute top-0 left-0 w-full z-50 py-7 px-8 md:px-12 lg:px-16 border-t-4 border-brand-orange">
      <div className="max-w-[1600px] mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-5 group cursor-pointer bg-white/50 backdrop-blur-md p-2 rounded-2xl border border-white/50">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-tr from-brand-orange to-brand-green rounded-lg blur-lg opacity-0 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative w-12 h-12 flex items-center justify-center bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
               <img src="https://cdn.builder.io/api/v1/image/assets%2F35e0e75a62d844d7a21b530719ef9b60%2Fccfcca01542244088f92f8f4bbe5cb32?format=webp&width=800&height=1200" alt="El Solar Logo" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
            </div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-display text-gray-900 leading-none tracking-tight">
              EL <span className="text-brand-orange">SOLAR</span>
            </h1>
            <div className="flex items-center space-x-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-brand-green"></div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500">
                Odontología
              </p>
            </div>
          </div>
        </div>

        {/* Navigation - Enhanced Hover */}
        <div className="hidden lg:flex items-center space-x-12 text-[11px] font-black uppercase tracking-[0.25em] text-gray-400">
          <a href="#inicio" className="hover:text-brand-green transition-all relative group py-2">
            Inicio
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-brand-orange transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
          <a href="#nosotros" className="hover:text-brand-green transition-all relative group py-2">
            Nosotros
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-brand-orange transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
          <a href="#servicios" className="hover:text-brand-green transition-all relative group py-2">
            Servicios
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-brand-orange transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
          <a href="#casos" className="hover:text-brand-green transition-all relative group py-2">
            Casos
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-brand-orange transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
          <a href="#contacto" className="hover:text-brand-green transition-all relative group py-2">
            Contacto
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-brand-orange transition-all duration-300 group-hover:w-full rounded-full"></span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden flex flex-col items-center justify-center w-10 h-10 space-y-1.5 group"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

        {/* Action Button - Intense Gradient */}
        <a href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Me%20gustaría%20agendar%20una%20cita%20en%20la%20clínica.%20¿Cuáles%20son%20los%20horarios%20disponibles?" target="_blank" rel="noopener noreferrer" className="hidden sm:flex gradient-brand hover:scale-105 text-white px-4 sm:px-8 py-2 sm:py-3.5 rounded-2xl text-[9px] sm:text-[11px] font-black uppercase tracking-widest shadow-orange-glow transition-all active:scale-95 items-center group cursor-pointer">
          <span className="mr-1 sm:mr-3">Agendar</span>
          <div className="w-4 h-4 sm:w-5 sm:h-5 bg-white/20 rounded-lg flex items-center justify-center group-hover:rotate-90 transition-transform">
             <svg className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M12 4v16m8-8H4" />
             </svg>
          </div>
        </a>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden mt-2 pb-6 bg-white border-b border-gray-200 shadow-xl rounded-b-3xl">
          <div className="flex flex-col space-y-0 pt-2 px-4">
            <a
              href="#inicio"
              onClick={handleNavClick}
              className="text-gray-800 font-black text-base uppercase tracking-[0.2em] hover:text-brand-orange hover:bg-orange-50/50 transition-all py-4 px-4 rounded-lg border-l-4 border-transparent hover:border-brand-orange"
            >
              Inicio
            </a>
            <a
              href="#nosotros"
              onClick={handleNavClick}
              className="text-gray-800 font-black text-base uppercase tracking-[0.2em] hover:text-brand-orange hover:bg-orange-50/50 transition-all py-4 px-4 rounded-lg border-l-4 border-transparent hover:border-brand-orange"
            >
              Nosotros
            </a>
            <a
              href="#servicios"
              onClick={handleNavClick}
              className="text-gray-800 font-black text-base uppercase tracking-[0.2em] hover:text-brand-orange hover:bg-orange-50/50 transition-all py-4 px-4 rounded-lg border-l-4 border-transparent hover:border-brand-orange"
            >
              Servicios
            </a>
            <a
              href="#casos"
              onClick={handleNavClick}
              className="text-gray-800 font-black text-base uppercase tracking-[0.2em] hover:text-brand-orange hover:bg-orange-50/50 transition-all py-4 px-4 rounded-lg border-l-4 border-transparent hover:border-brand-orange"
            >
              Casos
            </a>
            <a
              href="#contacto"
              onClick={handleNavClick}
              className="text-gray-800 font-black text-base uppercase tracking-[0.2em] hover:text-brand-orange hover:bg-orange-50/50 transition-all py-4 px-4 rounded-lg border-l-4 border-transparent hover:border-brand-orange"
            >
              Contacto
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
