import React from 'react';

const Services: React.FC = () => {
  const serviceItems = [
    {
      title: "Implantología",
      description: "Recupera tu sonrisa con implantes dentales de ultima generacion. Planificamos cada caso con tecnologia digital para lograr resultaods seguros, funcionales y naturales.",
      icon: "🦷",
      image: "https://cdn.builder.io/api/v1/image/assets%2F0c1e8104db844149b5d700c6dc73dc6a%2F657b43fc83ca47429adf3089956fe3bc?format=webp&width=800&height=1200",
      color: "brand-green",
      bgClass: "bg-brand-green/5",
      borderClass: "border-brand-green/20",
      accentBg: "bg-brand-green",
      shadowClass: "shadow-green-glow"
    },
    {
      title: "Ortodoncia",
      description: "Corregimos la posición de tus dientes y mandíbula para mejorar la oclusión y la estética facial. Utilizamos los sistemas más modernos, desde brackets tradicionales hasta alineadores invisibles.",
      icon: "✨",
      image: "https://cdn.builder.io/api/v1/image/assets%2F0c1e8104db844149b5d700c6dc73dc6a%2F3ce29ead85a847a99416eb2a8f6328cd?format=webp&width=800&height=1200",
      imageFit: "cover",
      color: "brand-orange",
      bgClass: "bg-brand-orange/5",
      borderClass: "border-brand-orange/20",
      accentBg: "bg-brand-orange",
      shadowClass: "shadow-orange-glow"
    },
    {
      title: "Endodoncia",
      description: "Tratamos la pulpa dental y los tejidos que rodean la raíz del diente. Realizamos procedimientos avanzados como la pulpectomía para salvar dientes dañados y devolverles su funcionalidad.",
      icon: "🔬",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fa2e43899c4e842b38b1eecb15d7b8214%2Fd97a54a1d26c407c9f953f4b2a247e6d?format=webp&width=800&height=1200",
      color: "brand-green",
      bgClass: "bg-brand-green/5",
      borderClass: "border-brand-green/20",
      accentBg: "bg-brand-green",
      shadowClass: "shadow-green-glow"
    },
    {
      title: "Periodoncia",
      description: "Prevenimos, diagnosticamos y tratamos enfermedades de las encías y el hueso de soporte. Realizamos limpiezas profundas y cirugías periodontales para mantener la base de tu sonrisa saludable.",
      icon: "🛡️",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fcaa4196686574b35af9c0a78bbc77914%2Fab6498f91931414bb1f4f55db41be1f0?format=webp&width=800&height=1200",
      color: "brand-orange",
      bgClass: "bg-brand-orange/5",
      borderClass: "border-brand-orange/20",
      accentBg: "bg-brand-orange",
      shadowClass: "shadow-orange-glow"
    },
    {
      title: "Cirugía Maxilofacial",
      description: "Tratamos enfermedades y lesiones complejas de la boca, mandíbula y rostro. Expertos en la extracción de dientes incluidos y reconstrucción maxilar con precisión quirúrgica absoluta.",
      icon: "👨‍⚕️",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fa2e43899c4e842b38b1eecb15d7b8214%2Faabe57d2953a4eca9c2b299c1d131155?format=webp&width=800&height=1200",
      color: "brand-green",
      bgClass: "bg-brand-green/5",
      borderClass: "border-brand-green/20",
      accentBg: "bg-brand-green",
      shadowClass: "shadow-green-glow"
    },
    {
      title: "Estética Dental",
      description: "Mejoramos la apariencia de tus dientes y sonrisa. Desde blanqueamientos dentales de alta potencia hasta carillas estéticas que transformarán por completo tu imagen personal.",
      icon: "💎",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fa2e43899c4e842b38b1eecb15d7b8214%2F19996e0edc954b3d9fb65a16ba2883d4?format=webp&width=800&height=1200",
      color: "brand-orange",
      bgClass: "bg-brand-orange/5",
      borderClass: "border-brand-orange/20",
      accentBg: "bg-brand-orange",
      shadowClass: "shadow-orange-glow"
    },
    {
      title: "Odontopediatría",
      description: "Cuidamos la salud bucal de tus hijos con un enfoque lúdico y reconfortante. Utilizamos técnicas especializadas para hacer que la experiencia dental sea agradable y sin miedo.",
      icon: "👶",
      image: "https://cdn.builder.io/api/v1/image/assets%2Fcaa4196686574b35af9c0a78bbc77914%2Fdcfb0774ee134e5fb03954d59cbe6e08?format=webp&width=800&height=1200",
      color: "brand-green",
      bgClass: "bg-brand-green/5",
      borderClass: "border-brand-green/20",
      accentBg: "bg-brand-green",
      shadowClass: "shadow-green-glow"
    }
  ];

  return (
    <section id="servicios" className="relative py-44 bg-white overflow-hidden scroll-mt-32">
      {/* BRAND COLOR ACCENTS - Fondos laterales más potentes */}
      <div className="absolute top-0 left-0 w-1/4 h-full bg-brand-orange/10 -z-10 transform skew-x-[12deg] -translate-x-32"></div>
      <div className="absolute bottom-0 right-0 w-1/3 h-[80%] bg-brand-green/10 -z-10 rounded-tl-[12rem] border-l-[20px] border-white"></div>
      
      {/* Patrón de puntos con color de marca */}
      <div className="absolute top-1/4 left-10 w-40 h-80 opacity-30 hidden lg:block">
         <svg width="100%" height="100%" fill="#fbc02d">
            <pattern id="dots-services-colored" width="24" height="24" patternUnits="userSpaceOnUse">
               <circle cx="4" cy="4" r="3" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots-services-colored)" />
         </svg>
      </div>

      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 relative z-10">
        
        {/* HEADER SECTION - Inyección de color sólido */}
        <div className="text-center mb-20 md:mb-44">
          <header className="inline-block relative w-full sm:w-auto px-4 sm:px-0">
            <div className="relative z-10">
              <span className="font-script text-4xl md:text-6xl lg:text-8xl text-brand-green block mb-2 drop-shadow-md">Lo que hacemos</span>
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-6 md:py-8 px-6 md:px-12 lg:px-20 rounded-2xl transform -rotate-1 shadow-2xl border-l-8 border-brand-green relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-green/5"></div>
                <h2 className="font-display text-2xl md:text-5xl lg:text-8xl text-white uppercase tracking-tighter leading-none break-words relative z-10">
                  Nuestras <span className="text-brand-orange">Especialidades</span>
                </h2>
              </div>
            </div>
            {/* Elemento decorativo detrás del bloque */}
            <div className="absolute -top-6 -right-6 -bottom-6 -left-6 bg-brand-green/20 rounded-[3rem] -z-10 rotate-2 hidden sm:block"></div>
          </header>

          <div className="mt-8 md:mt-16 max-w-4xl mx-auto relative px-4 sm:px-0">
            <p className="text-sm sm:text-xl md:text-2xl text-gray-600 font-semibold leading-relaxed mb-4">
              En <span className="text-brand-green font-black">El Solar</span> combinamos años de experiencia académica internacional con la calidez humana que tú mereces.
            </p>
            <p className="text-xs sm:text-lg md:text-xl text-brand-green font-black uppercase tracking-widest mb-6">
              Nuestra Especialidad: Implantología Dental de Excelencia
            </p>
            <div className="mt-6 md:mt-8 flex justify-center space-x-4">
              <div className="w-16 md:w-20 h-2 bg-brand-green rounded-full"></div>
              <div className="w-20 md:w-24 h-2 bg-brand-orange rounded-full"></div>
              <div className="w-6 md:w-8 h-2 bg-brand-green rounded-full"></div>
            </div>
          </div>
        </div>

        {/* SERVICES GRID - Tarjetas con mucho más color y contraste */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-10 lg:gap-14">
          {serviceItems.map((service, index) => {
            const isImplantologia = index === 0;

            if (isImplantologia) {
              return (
                <div
                  key={index}
                  className="group relative lg:col-span-3 lg:w-[92%] lg:max-w-[1320px] lg:mx-auto bg-gradient-to-br from-brand-green/12 via-white to-brand-green/5 border-brand-green/40 shadow-xl shadow-brand-green/20 rounded-[3rem] md:rounded-[4.5rem] border-3 md:border-4 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:-translate-y-2 md:hover:-translate-y-4 flex flex-col lg:flex-row items-stretch gap-4 md:gap-6 p-5 md:p-7 lg:p-9 xl:p-10 overflow-hidden"
                >
                  <div className="absolute inset-3 rounded-[2.5rem] md:rounded-[4rem] border border-brand-green/15 pointer-events-none"></div>
                  <div className="absolute -top-20 -right-20 w-40 md:w-48 h-40 md:h-48 bg-brand-green opacity-10 group-hover:opacity-20 rounded-full transition-all duration-700"></div>

                  <div className="flex-1 relative z-10 flex flex-col justify-between">
                    <div>
                      <div className="mb-4 md:mb-6 flex items-start justify-between gap-4">
                        <div className="inline-flex items-center space-x-2 bg-brand-green/20 border border-brand-green/80 px-4 py-2 rounded-full shadow-sm shadow-brand-green/10">
                          <span className="text-brand-green font-black text-[11px] uppercase tracking-widest">⭐ Nuestra Especialidad</span>
                        </div>
                        <span className="text-4xl md:text-6xl font-display font-black text-brand-green opacity-20 group-hover:opacity-40 transition-opacity drop-shadow-md leading-none">
                          01
                        </span>
                      </div>

                      <h4 className="font-display text-[1.25rem] sm:text-[1.6rem] md:text-[2.1rem] lg:text-[2.7rem] xl:text-[3rem] font-black leading-none text-gray-900 uppercase tracking-tight mb-4 md:mb-5 group-hover:text-brand-green transition-colors break-words">
                        {service.title}
                      </h4>

                      <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-lg leading-7 md:leading-8 lg:leading-8 font-semibold max-w-[36rem]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-8 md:mt-10 flex items-center gap-3 md:gap-4">
                      <div className="h-2 md:h-3 w-16 md:w-24 rounded-full bg-brand-green"></div>
                      <div className="h-2 md:h-3 w-10 md:w-16 rounded-full bg-brand-orange"></div>
                      <div className="h-2 md:h-3 w-6 md:w-10 rounded-full bg-brand-green"></div>
                    </div>
                  </div>

                  {service.image && (
                    <div className="relative z-10 flex-[0_0_auto] lg:w-[33%] min-h-[220px] md:min-h-[280px] lg:min-h-[320px] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-lg border-2 md:border-3 border-white bg-white flex items-center justify-center p-3 md:p-4">
                      <img src={service.image} alt={service.title} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div
                key={index}
                className={`group relative ${service.bgClass} p-6 md:p-10 lg:p-14 rounded-[3rem] md:rounded-[4.5rem] border-3 md:border-4 ${service.borderClass} transition-all duration-500 hover:bg-white hover:shadow-2xl hover:-translate-y-2 md:hover:-translate-y-4 flex flex-col h-full overflow-hidden`}
              >
                {/* Círculo de color de fondo al hover */}
                <div className={`absolute -top-20 -right-20 w-40 md:w-48 h-40 md:h-48 ${service.accentBg} opacity-0 group-hover:opacity-10 rounded-full transition-all duration-700`}></div>

                {/* Service Number */}
                <div className="mb-4 md:mb-6 flex items-end justify-between relative z-10">
                  <div className="flex-1"></div>
                  <span className={`text-3xl md:text-5xl font-display font-black ${service.color === 'brand-green' ? 'text-brand-green' : 'text-brand-orange'} opacity-20 group-hover:opacity-40 transition-opacity drop-shadow-md`}>
                    0{index + 1}
                  </span>
                </div>

                {/* Text Content */}
                <div className="relative z-10 mb-6 md:mb-8">
                  <h4 className="font-display text-lg md:text-2xl lg:text-3xl text-gray-900 uppercase tracking-tight mb-3 md:mb-4 group-hover:text-brand-green transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>

                {/* Image - Grande y debajo del texto */}
                {service.image && (
                  <div className={`mb-4 md:mb-6 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg border-2 md:border-3 border-white bg-white flex items-center justify-center relative z-10 ${service.imageFit === 'cover' ? 'min-h-[280px]' : 'min-h-[200px] p-3 md:p-4'}`}>
                    <img src={service.image} alt={service.title} className={`${service.imageFit === 'cover' ? 'w-full h-full object-cover' : 'max-w-full max-h-full object-contain'} group-hover:scale-105 transition-transform duration-500`} />
                  </div>
                )}

                {/* Icono - Solo si no hay imagen */}
                {!service.image && (
                  <div className="mb-6 md:mb-8 flex justify-center relative z-10">
                    <div className={`w-20 md:w-28 h-20 md:h-28 ${service.accentBg} rounded-2xl md:rounded-3xl flex items-center justify-center text-4xl md:text-6xl shadow-xl transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 border-3 md:border-4 border-white`}>
                      {service.icon}
                    </div>
                  </div>
                )}

                {/* Footer Card Decorative */}
                <div className="mt-auto pt-3 md:pt-4 border-t-2 border-white flex items-center justify-end relative z-10">
                  <div className={`w-3 md:w-4 h-3 md:h-4 rounded-full ${service.accentBg} animate-pulse shadow-lg`}></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM CTA - Trust Banner Potente */}
        <div className="mt-16 md:mt-32 relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-brand-orange to-brand-green rounded-[4rem] md:rounded-[6rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
          <div className="relative bg-brand-green py-8 md:py-16 px-6 md:px-24 rounded-[3rem] md:rounded-[5.5rem] shadow-green-glow flex flex-col lg:flex-row justify-between items-center gap-6 md:gap-12 border-[8px] md:border-[12px] border-white overflow-hidden">
            {/* Fondo dinámico del banner */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-[-20deg] translate-x-32 hidden md:block"></div>

            <div className="text-center lg:text-left relative z-10">
              <div className="inline-flex items-center space-x-2 md:space-x-3 mb-3 md:mb-4 bg-white/20 px-3 md:px-4 py-1.5 md:py-2 rounded-full">
                <span className="w-1.5 md:w-2 h-1.5 md:h-2 bg-white rounded-full animate-ping"></span>
                <span className="text-white font-black text-[8px] md:text-[10px] uppercase tracking-widest">Confianza & Resultados</span>
              </div>
              <h3 className="text-white font-display text-2xl sm:text-4xl lg:text-6xl uppercase leading-none mb-3 md:mb-6 break-words">
                ¿Listo para transformar <br /> <span className="text-gray-900">Tu sonrisa?</span>
              </h3>
              <p className="text-white/90 text-sm md:text-xl font-medium max-w-md">Agenda tu cita de evaluación hoy y descubre por qué somos los mejores.</p>
            </div>

            <a href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Me%20interesan%20los%20servicios%20de%20la%20clínica.%20¿Cuál%20sería%20el%20mejor%20tratamiento%20para%20mi%20y%20cuándo%20puedo%20agendar?" target="_blank" rel="noopener noreferrer" className="relative z-10 bg-gray-900 text-white px-8 md:px-20 py-4 md:py-10 rounded-[2rem] md:rounded-[3rem] font-black uppercase tracking-widest text-sm md:text-2xl hover:bg-brand-orange hover:text-gray-900 hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center group/btn whitespace-nowrap cursor-pointer">
              Agendar Ahora
              <svg className="w-5 md:w-8 h-5 md:h-8 ml-2 md:ml-6 group-hover/btn:translate-x-3 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Marca de agua de fondo con más color */}
      <div className="absolute bottom-10 left-10 pointer-events-none opacity-[0.05] select-none flex flex-col items-start">
        <span className="text-[12rem] font-display uppercase leading-none text-brand-green">EXCELENCIA</span>
        <span className="text-[12rem] font-display uppercase leading-none text-brand-orange -mt-10">DENTAL</span>
      </div>
    </section>
  );
};

export default Services;
