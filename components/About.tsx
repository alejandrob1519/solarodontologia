import React from 'react';

const About: React.FC = () => {
  return (
    <section id="nosotros" className="relative py-32 overflow-hidden bg-transparent scroll-mt-32">
      {/* DECORATIVE COLOR BLOCKS - Aggressive brand presence */}
      <div className="absolute top-0 right-0 w-[45%] h-full bg-brand-green hidden lg:block -z-10 translate-x-20 transform skew-x-[-15deg] shadow-[-20px_0_50px_rgba(0,0,0,0.1)]"></div>
      <div className="absolute top-0 right-[44%] w-8 h-full bg-brand-orange hidden lg:block -z-10 transform skew-x-[-15deg]"></div>
      
      {/* Brand Ambient Colors */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px]"></div>

      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side */}
        <div className="space-y-10 animate-fade-in-up">
          <header className="relative">
            {/* Removed the background "HELLO" text as requested */}
            <h2 className="font-display text-4xl sm:text-6xl md:text-8xl text-gray-800 leading-none mb-4 relative z-10 font-bold tracking-tight">¡Bienvenidos!</h2>
            <div className="flex items-center space-x-3">
               <div className="h-2 w-16 sm:w-24 bg-brand-orange rounded-full shadow-[0_0_15px_rgba(251,192,45,0.4)]"></div>
               <div className="h-2 w-4 sm:w-6 bg-brand-green rounded-full shadow-[0_0_15px_rgba(136,196,64,0.4)]"></div>
            </div>
          </header>

          <div className="space-y-4 sm:space-y-8 text-gray-600 leading-relaxed text-sm sm:text-xl relative">
            <p className="border-l-8 border-brand-green pl-4 sm:pl-6 py-3 sm:py-4 bg-green-50/40 rounded-r-[2rem] shadow-sm">
              En <span className="text-gray-900 font-black uppercase tracking-tight">El Solar Odontología</span>, brindamos atención odontológica moderna con enfoque personalizado. Queremos que tu experiencia sea <span className="text-brand-orange font-bold decoration-brand-orange decoration-2 underline underline-offset-8">cómoda, segura y satisfactoria.</span>
            </p>
            <p className="pl-4 sm:pl-6 font-medium">
              Nuestro equipo, liderado por el <span className="text-brand-green font-bold text-lg sm:text-2xl underline decoration-brand-orange decoration-4 underline-offset-4">Dr. Esvit Moraya Durand</span>, combina experiencia clínica, tecnología digital y trato humano para cuidar tu sonrisa.
            </p>
          </div>

          {/* Cards Vision/Mission - Colored Shadows and Borders */}
          <div className="grid grid-cols-1 gap-4 sm:gap-8 pt-2 sm:pt-4">
            <div className="relative group">
              <div className="absolute -left-4 sm:-left-6 top-6 sm:top-1/2 sm:-translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 bg-brand-green text-white rounded-2xl flex items-center justify-center font-display text-xl sm:text-3xl z-20 shadow-green-glow group-hover:rotate-12 transition-transform border-4 border-white">1</div>
              <div className="bg-white border-l-[8px] sm:border-l-[10px] border-brand-orange rounded-[3rem] p-6 sm:p-10 pl-12 sm:pl-16 shadow-orange-glow transition-all hover:scale-[1.02] border border-gray-100">
                <h4 className="font-display text-sm sm:text-xl uppercase tracking-widest text-brand-orange mb-2 sm:mb-3">Visión</h4>
                <p className="text-sm sm:text-lg text-gray-500 font-medium leading-relaxed">
                  Ser reconocidos como una de las clínicas odontológicas de referencia en Arequipa, destacando por la excelencia clínica en implantología, el uso de odontología digital de última generación, y una experiencia para el paciente que supere los estándares tradicionales de atención dental. Aspiramos a transformar la manera en que las personas viven la odontología, ofreciendo resultados predecibles, estéticos y duraderos, en un entorno que inspire confianza y bienestar.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -left-4 sm:-left-6 top-6 sm:top-1/2 sm:-translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 bg-brand-green text-white rounded-2xl flex items-center justify-center font-display text-xl sm:text-3xl z-20 shadow-green-glow group-hover:rotate-12 transition-transform border-4 border-white">2</div>
              <div className="bg-white border-l-[8px] sm:border-l-[10px] border-brand-orange rounded-[3rem] p-6 sm:p-10 pl-12 sm:pl-16 shadow-orange-glow transition-all hover:scale-[1.02] border border-gray-100">
                <h4 className="font-display text-sm sm:text-xl uppercase tracking-widest text-brand-orange mb-2 sm:mb-3">Misión</h4>
                <p className="text-sm sm:text-lg text-gray-500 font-medium leading-relaxed">
                  Brindar tratamientos odontológicos de alta calidad, especialmente en rehabilitación oral e implantes dentales, combinando tecnología avanzada, formación especializada y atención humana, para devolver a cada paciente salud, confianza y bienestar. En Solar Odontología nos comprometemos a ofrecer una experiencia segura, honesta y personalizada, en un ambiente moderno y acogedor que prioriza el confort y la tranquilidad del paciente.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 sm:pt-8">
            <a href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Me%20gustaría%20agendar%20una%20consulta%20con%20el%20Dr.%20Esvit%20para%20conocer%20sobre%20mis%20opciones%20de%20tratamiento." target="_blank" rel="noopener noreferrer" className="gradient-brand text-white px-8 sm:px-14 py-4 sm:py-6 rounded-[2.5rem] font-bold text-sm sm:text-2xl shadow-orange-glow hover:brightness-110 hover:scale-105 transition-all flex items-center group relative overflow-hidden cursor-pointer inline-flex">
              <span className="relative z-10">Agendar Consulta</span>
              <div className="ml-3 sm:ml-5 w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform relative z-10">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
          </div>
        </div>

        {/* Right Side: Collage with Aggressive Color Accents */}
        <div className="relative">
          {/* Intense pattern background */}
          <div className="absolute -top-12 -right-12 opacity-40 hidden lg:block">
            <svg width="220" height="220" viewBox="0 0 100 100" fill="white">
              <pattern id="dot-pattern-large" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="2" />
              </pattern>
              <rect width="100" height="100" fill="url(#dot-pattern-large)" />
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-8 lg:gap-10 relative z-10 p-2 md:p-6">
            {/* Image 1 */}
            <div className="aspect-square rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border-[6px] md:border-[12px] border-white shadow-2xl transform hover:scale-110 transition-transform duration-700 hover:rotate-3 group cursor-pointer relative">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F35e0e75a62d844d7a21b530719ef9b60%2Fe97e0103c88a449d9644af2c7ae02cb7?format=webp&width=800&height=1200" alt="Clínica" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-brand-orange/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            {/* Image 2 */}
            <div className="aspect-square rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border-[6px] md:border-[12px] border-white shadow-2xl transform md:translate-y-16 hover:scale-110 transition-transform duration-700 hover:-rotate-3 group cursor-pointer relative">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F35e0e75a62d844d7a21b530719ef9b60%2F0a5c40e116c84095a4fb473f27e07601?format=webp&width=800&height=1200" alt="Tecnología" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-brand-green/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            {/* Image 3 */}
            <div className="aspect-square rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border-[6px] md:border-[12px] border-white shadow-2xl transform md:-translate-y-8 hover:scale-110 transition-transform duration-700 hover:-rotate-3 group cursor-pointer relative">
              <img src="https://cdn.builder.io/api/v1/image/assets%2Fa21aaf0716cb47fa95d2b3c7aee4a160%2F52a0a536451a40278e628f313e6d0b0e?format=webp&width=800&height=1200" alt="Equipo" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-brand-orange/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            {/* Image 4 */}
            <div className="aspect-square rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border-[6px] md:border-[12px] border-white shadow-2xl transform md:translate-y-8 hover:scale-110 transition-transform duration-700 hover:rotate-3 group cursor-pointer relative">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F35e0e75a62d844d7a21b530719ef9b60%2F6bfaf87918b2480ebe223f1c794c8638?format=webp&width=800&height=1200" alt="Sonrisa" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-brand-green/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
          
          {/* Intense Design Accents - Spinning and Glowing */}
          <div className="absolute -bottom-20 -right-16 w-64 h-64 border-[24px] border-brand-orange/20 rounded-full -z-10 animate-[spin_12s_linear_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand-orange/30 blur-[80px] -z-10"></div>
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-brand-green/20 blur-[40px] rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default About;
