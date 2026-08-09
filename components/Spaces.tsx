import React from 'react';

const Spaces: React.FC = () => {
  return (
    <section className="relative py-40 bg-white overflow-hidden">
      {/* BRAND ACCENTS - INTENSE DESIGN */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-brand-green/5 hidden lg:block -z-10 transform skew-x-[-15deg] translate-x-20"></div>
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-px h-64 bg-gradient-to-b from-brand-orange to-transparent opacity-30"></div>
      
      {/* Decorative Geometry */}
      <div className="absolute top-[10%] left-[5%] w-64 h-64 border-[40px] border-brand-orange/5 rounded-full animate-pulse-soft"></div>
      <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-brand-green/5 rounded-full blur-[100px]"></div>

      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 lg:gap-20 items-center">

          {/* TEXT SIDE - Column 1-7 (Ampliado de 6 a 7 para dar más aire al título y evitar cortes) */}
          <div className="lg:col-span-7 space-y-8 md:space-y-16 order-2 lg:order-1">
            <div className="w-full">
              <div className="flex items-center space-x-2 md:space-x-4 mb-4 md:mb-6">
                <span className="w-8 md:w-12 h-1.5 bg-brand-orange rounded-full"></span>
                <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-brand-green">Infraestructura de Élite</span>
              </div>
              {/* Título optimizado: Contenedor sin restricciones de ancho para evitar cortes en la tipografía gruesa */}
              <div className="relative">
                <h2 className="font-display text-3xl sm:text-5xl lg:text-[7.5rem] text-gray-900 leading-[1] uppercase mb-6 md:mb-10 block w-full">
                  ¿Por qué <br />
                  <span className="text-gradient inline-block py-2">elegir El Solar?</span>
                </h2>
              </div>
              <p className="text-sm sm:text-xl lg:text-2xl text-gray-500 font-medium leading-relaxed max-w-2xl">
                Hemos diseñado cada rincón de nuestra clínica para que tu visita sea una experiencia de bienestar total, combinando la calidez del hogar con la precisión quirúrgica.
              </p>
            </div>

            {/* Los 3 Pilares Solicitados */}
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6 md:gap-10">
              {/* Pila 1: Ambiente Acogedor */}
              <div className="group relative pl-16 md:pl-24 transition-all hover:translate-x-2 md:hover:translate-x-4">
                <div className="absolute left-0 top-0 w-12 md:w-16 h-12 md:h-16 bg-brand-green text-white rounded-[1.2rem] md:rounded-[1.5rem] flex items-center justify-center shadow-green-glow group-hover:rotate-12 transition-transform">
                  <svg className="w-6 md:w-8 h-6 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h4 className="font-display text-lg md:text-2xl uppercase tracking-tighter text-gray-900 mb-1 md:mb-2">Experiencia del Paciente</h4>
                <p className="text-gray-500 text-sm md:text-lg leading-relaxed max-w-lg">Espacios diseñados para tu confort, con luz natural y música ambiental que eliminan el estrés de ir al dentista.</p>
              </div>

              {/* Pila 2: Tecnología de Vanguardia */}
              <div className="group relative pl-16 md:pl-24 transition-all hover:translate-x-2 md:hover:translate-x-4">
                <div className="absolute left-0 top-0 w-12 md:w-16 h-12 md:h-16 bg-brand-orange text-white rounded-[1.2rem] md:rounded-[1.5rem] flex items-center justify-center shadow-orange-glow group-hover:-rotate-12 transition-transform">
                  <svg className="w-6 md:w-8 h-6 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="font-display text-lg md:text-2xl uppercase tracking-tighter text-gray-900 mb-1 md:mb-2">Tecnología Digital</h4>
                <p className="text-gray-500 text-sm md:text-lg leading-relaxed max-w-lg">Planificación precisa para mayor seguridad, equipamiento digital de última generación, escaneo intraoral y radiología de baja radiación para diagnósticos precisos.</p>
              </div>

              {/* Pila 3: Higiene y Limpieza */}
              <div className="group relative pl-16 md:pl-24 transition-all hover:translate-x-2 md:hover:translate-x-4">
                <div className="absolute left-0 top-0 w-12 md:w-16 h-12 md:h-16 bg-brand-green text-white rounded-[1.2rem] md:rounded-[1.5rem] flex items-center justify-center shadow-green-glow group-hover:rotate-12 transition-transform">
                  <svg className="w-6 md:w-8 h-6 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h4 className="font-display text-lg md:text-2xl uppercase tracking-tighter text-gray-900 mb-1 md:mb-2">Higiene y Limpieza</h4>
                <p className="text-gray-500 text-sm md:text-lg leading-relaxed max-w-lg">Protocolos de esterilización automatizados y bioseguridad rigurosa bajo estándares internacionales de salud.</p>
              </div>
            </div>
          </div>

          {/* IMAGE SIDE - Column 8-12 (Compacto pero organizado para no tapar) */}
          <div className="lg:col-span-5 relative lg:h-[700px] flex items-center justify-center order-1 lg:order-2">

            {/* 1. Main Base Image - En el fondo y más limpia */}
            <div className="relative w-full h-[60vh] md:h-[80vh] lg:h-[80%] z-0">
               <div className="w-full h-full rounded-[3rem] md:rounded-[5rem] overflow-hidden border-[8px] md:border-[12px] border-white shadow-2xl">
                 <img
                    src="https://cdn.builder.io/api/v1/image/assets%2Fcaa4196686574b35af9c0a78bbc77914%2F0ac412877a624a069f48230e51185203?format=webp&width=800&height=1200"
                    alt="Clínica El Solar Principal"
                    className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                 />
               </div>
               {/* Pattern decorativo detrás de la principal */}
               <div className="absolute -top-10 -right-10 w-40 h-40 opacity-10 rotate-45 -z-10 text-brand-orange hidden md:block">
                  <svg width="100%" height="100%" fill="currentColor">
                    <pattern id="grid-dots" width="12" height="12" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1.5" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid-dots)" />
                  </svg>
               </div>
            </div>

            {/* 2. Secondary Image 1 - Arriba a la izquierda, desplazada para no tapar el centro */}
            <div className="hidden md:block absolute -top-12 -left-12 lg:-left-20 w-[60%] aspect-square z-20 group">
              <div className="w-full h-full rounded-[3rem] md:rounded-[4rem] overflow-hidden border-[10px] md:border-[15px] border-white shadow-green-glow group-hover:scale-105 transition-transform duration-700">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F35e0e75a62d844d7a21b530719ef9b60%2F682fd10a06c24d36aa656fe80ada62eb?format=webp&width=800&height=1200"
                  alt="Confort"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-8 -right-4 bg-brand-orange text-white px-4 md:px-5 py-1.5 md:py-2 rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest shadow-lg z-30">
                Luz Natural
              </div>
            </div>

            {/* 3. Secondary Image 2 - Abajo a la derecha, desplazada hacia afuera */}
            <div className="hidden lg:block absolute -bottom-12 -right-12 lg:-right-20 w-[70%] aspect-video z-30 group">
              <div className="w-full h-full rounded-[3rem] md:rounded-[4rem] overflow-hidden border-[10px] md:border-[15px] border-white shadow-orange-glow group-hover:scale-105 transition-transform duration-700">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F35e0e75a62d844d7a21b530719ef9b60%2F33b050e61e5341098caafd0e0d4a88d7?format=webp&width=800&height=1200"
                  alt="Tecnología Dental"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-green/10 mix-blend-overlay"></div>
              </div>
              <div className="absolute -bottom-4 left-8 bg-brand-green text-white px-4 md:px-5 py-1.5 md:py-2 rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest shadow-lg z-40">
                Alta Precisión
              </div>
            </div>

            {/* Acentos de diseño adicionales */}
            <div className="absolute top-1/2 right-[-20%] w-32 h-32 border-[12px] border-brand-orange/10 rounded-full animate-pulse hidden lg:block"></div>
            <div className="absolute bottom-1/4 left-[-15%] w-20 h-20 bg-brand-green/20 rounded-full blur-2xl hidden lg:block"></div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Spaces;
