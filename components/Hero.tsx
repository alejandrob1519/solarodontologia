import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen sm:min-h-[95vh] flex items-center overflow-hidden pt-24 sm:pt-28 md:pt-32 lg:pt-20 bg-white scroll-mt-32">
      {/* BACKGROUND DESIGN ELEMENTS - SUBTLE */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-brand-green/4 hidden lg:block -z-10 border-l-[12px] border-brand-orange/15"></div>

      {/* Floating Blobs with Brand Colors */}
      <div className="absolute -top-[10%] -left-[5%] w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] lg:w-[600px] lg:h-[600px] bg-brand-green/12 rounded-full blur-[80px] sm:blur-[100px] lg:blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] bg-brand-orange/12 rounded-full blur-[80px] sm:blur-[100px] lg:blur-[120px] pointer-events-none"></div>
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute bottom-20 left-20 w-48 h-48 opacity-12 hidden lg:block">
         <svg width="100%" height="100%" fill="#fbc02d">
            <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
               <circle cx="3" cy="3" r="2.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots)" />
         </svg>
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 md:gap-16 lg:gap-24 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col items-start order-1 lg:order-1 animate-fade-in-up">
          
          <div className="inline-flex items-center space-x-2 mb-4 sm:mb-6 bg-brand-orange/10 px-3 sm:px-6 py-1.5 sm:py-3 rounded-2xl border border-brand-orange/20">
            <span className="flex h-2 w-2 sm:h-3 sm:w-3 relative">
              <span className="relative inline-flex rounded-full h-2 w-2 sm:h-3 sm:w-3 bg-brand-green"></span>
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.15em] text-gray-700">Excelencia Odontológica</span>
          </div>
          
          <div className="mb-6 sm:mb-10 relative w-full overflow-visible">
            <h1 className="flex flex-col relative z-10 overflow-visible">
              <div className="inline-block relative overflow-visible pr-6 sm:pr-12 lg:pr-24">
                <span className="text-4xl sm:text-5xl md:text-6xl lg:text-[7.5rem] font-display text-gray-800 tracking-normal leading-[0.8] uppercase inline-block break-words sm:whitespace-nowrap">
                  EL <span className="text-gradient">SOLAR</span>
                </span>
                {/* Underline accent */}
                <div className="absolute -bottom-2 left-0 w-1/2 h-3 bg-brand-green/8 rounded-full"></div>
              </div>
              <div className="flex items-center mt-2 sm:mt-4 flex-wrap">
                <div className="h-1 w-10 sm:w-14 md:w-24 bg-brand-orange/50 rounded-full mr-2 sm:mr-3 md:mr-6"></div>
                <span className="text-xs sm:text-base md:text-lg lg:text-2xl font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] lg:tracking-[0.4em] text-gray-700">
                  Odontología
                </span>
              </div>
            </h1>
            <div className="absolute -top-12 -left-8 w-32 h-32 sm:w-40 sm:h-40 bg-brand-green opacity-3 sm:opacity-5 rounded-full blur-3xl hidden sm:block"></div>
          </div>

          <div className="relative mb-6 sm:mb-8 lg:mb-14 pl-4 sm:pl-6 lg:pl-10 group">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 sm:w-2 lg:w-3 bg-gradient-to-b from-brand-orange/50 via-brand-green/50 to-brand-orange/50 rounded-full"></div>
            <div className="space-y-1 sm:space-y-2">
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-700 leading-tight tracking-tight">
                Especialistas en Implantes
              </h2>
              <h2 className="font-display text-base sm:text-2xl md:text-4xl lg:text-5xl text-gray-700 uppercase tracking-tight flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0">
                <span className="text-brand-green">Dentales en Arequipa</span>
                <span className="hidden sm:inline ml-4 md:ml-6 h-1.5 sm:h-2 w-14 sm:w-20 bg-brand-orange/40 rounded-full"></span>
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-base md:text-lg lg:text-xl text-gray-700 font-normal max-w-xl leading-relaxed mb-6 sm:mb-8 lg:mb-16">
            Recupera tu sonrisa con <span className="text-gray-800 font-semibold border-b-2 border-brand-green pb-1">tecnología avanzada</span> y planificación digital. Tu transformación comienza hoy.
          </p>

          <div className="flex flex-col w-full gap-3 sm:gap-4 lg:gap-8 sm:flex-row sm:w-auto">
            <a href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Quisiera%20agendar%20una%20cita%20lo%20antes%20posible.%20¿Cuáles%20son%20los%20horarios%20disponibles?" target="_blank" rel="noopener noreferrer" className="gradient-brand text-white px-6 sm:px-10 md:px-14 py-3 sm:py-4 lg:py-7 rounded-[2.5rem] font-bold text-xs sm:text-sm md:text-base lg:text-xl shadow-orange-glow hover:scale-105 hover:brightness-110 transition-all duration-500 flex items-center justify-center group overflow-hidden relative cursor-pointer">
              <span className="relative z-10 uppercase tracking-widest">Agendar Cita</span>
              <svg className="w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 ml-1 sm:ml-2 lg:ml-4 group-hover:translate-x-2 transition-transform relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:left-[100%] transition-all duration-700"></div>
            </a>
            <a href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Me%20gustaría%20conocer%20más%20sobre%20sus%20servicios%20dentales.%20¿Cuál%20es%20el%20mejor%20tratamiento%20para%20mi%20caso?" target="_blank" rel="noopener noreferrer" className="bg-white border-2 sm:border-4 border-brand-green text-brand-green px-6 sm:px-10 md:px-14 py-3 sm:py-4 lg:py-7 rounded-[2.5rem] font-bold text-xs sm:text-sm md:text-base lg:text-xl hover:bg-brand-green/5 transition-all duration-500 shadow-sm uppercase tracking-wide sm:tracking-widest cursor-pointer">
              Nuestros Servicios
            </a>
          </div>
        </div>

        {/* Right Side: Image with Intense Framing */}
        <div className="lg:col-span-5 order-2 lg:order-2 flex items-center justify-center relative mt-4 sm:mt-0">
          {/* Subtle Color Background Shapes */}
          <div className="absolute -top-12 -right-12 w-full h-full bg-brand-orange/15 rounded-[5rem] rotate-6 -z-10 blur-sm hidden sm:block"></div>
          <div className="absolute -bottom-10 -left-10 w-full h-full border-[12px] border-brand-green/12 rounded-[5rem] -rotate-6 -z-10 hidden sm:block"></div>

          <div className="relative w-full aspect-[4/5] lg:aspect-[3.5/4] max-w-[280px] sm:max-w-[350px] lg:max-w-[550px] group">
            <div className="relative z-10 w-full h-full rounded-[2rem] sm:rounded-[3rem] lg:rounded-[5rem] overflow-hidden border-[4px] sm:border-[8px] lg:border-[12px] border-white ring-1 ring-brand-green/20">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fa21aaf0716cb47fa95d2b3c7aee4a160%2Faa9e84d8d6c14d088ca682297490a99c?format=webp&width=800&height=1200"
                alt="El Solar Odontología"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                style={{ objectPosition: 'center top' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Design accents */}
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-brand-orange/30 rounded-[4rem] -z-10 animate-pulse hidden sm:block"></div>
            <div className="absolute -top-10 -left-10 w-28 h-28 bg-brand-green/30 rounded-full -z-10 hidden sm:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
