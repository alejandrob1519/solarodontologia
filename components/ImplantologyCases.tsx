import React from 'react';

const ImplantologyCases: React.FC = () => {
  const cases = [
    {
      title: "¿Quieres saber cómo se planifica un implante dental de manera digital?",
      description: "Tratamiento de implantes dentales realizado con una planificación cuidadosa y un seguimiento clínico constante. Descubre cómo utilizamos tecnología 3D para garantizar resultados óptimos.",
      icon: "📱"
    },
    {
      title: "¿Buscas una sonrisa perfecta?",
      description: "Clínica dental El Solar es tu respuesta. Nuestro equipo de expertos te brindan la mejor atención dental con tecnología de última generación en implantología.",
      icon: "✨"
    }
  ];

  return (
    <section id="casos" className="relative py-44 bg-gradient-to-b from-white to-gray-50 overflow-hidden scroll-mt-32">
      {/* BACKGROUND ELEMENTS */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-orange/5 -z-10 transform skew-x-[-10deg] translate-x-20"></div>
      
      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 relative z-10">
        
        {/* HEADER */}
        <div className="mb-16 md:mb-32 text-center">
          <span className="inline-block py-1.5 px-4 md:py-2 md:px-6 rounded-full bg-brand-orange text-white text-[9px] md:text-xs font-black uppercase tracking-[0.3em] mb-4 md:mb-6 shadow-orange-glow">
            Casos Reales
          </span>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-7xl text-gray-900 leading-[1.1] uppercase mb-4 md:mb-8">
            Implantología en
            <br />
            <span className="text-gradient">Acción</span>
          </h2>
          <p className="text-sm sm:text-xl md:text-2xl text-gray-600 font-medium max-w-3xl mx-auto leading-relaxed">
            Conoce los casos de éxito de nuestros pacientes y descubre cómo transformamos sonrisas con tecnología de vanguardia.
          </p>
        </div>

        {/* VIDEOS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 mb-16 md:mb-24 lg:mb-32">
          {/* VIDEO 1 */}
          <div className="relative group">
            <div className="relative z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl border-[6px] md:border-[8px] border-white h-[480px] md:h-[600px]">
              <video
                src="https://cdn.builder.io/o/assets%2Fb00b4e370c7a435587fe58207b6daa86%2F37e19ef3870b460191ba54963578a0c7?alt=media&token=a58eee18-6b73-4d44-9ab7-712fd494556e&apiKey=b00b4e370c7a435587fe58207b6daa86"
                controls
                className="w-full h-full object-contain bg-black"
              />
            </div>

            {/* Decorative Frames */}
            <div className="absolute -inset-3 md:-inset-4 border-[7px] md:border-[10px] border-brand-orange/10 rounded-[1.8rem] md:rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 hidden sm:block"></div>

            {/* Accent Circles */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-orange rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse"></div>
          </div>

          {/* VIDEO 2 */}
          <div className="relative group">
            <div className="relative z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl border-[6px] md:border-[8px] border-white h-[480px] md:h-[600px]">
              <video
                src="https://cdn.builder.io/o/assets%2Fb00b4e370c7a435587fe58207b6daa86%2F5162dc407ef5472291d9ebe872d6d143?alt=media&token=1ab3f98c-1f4d-4fb2-a669-9e305cee1ead&apiKey=b00b4e370c7a435587fe58207b6daa86"
                controls
                className="w-full h-full object-contain bg-black"
              />
            </div>

            {/* Decorative Frames */}
            <div className="absolute -inset-3 md:-inset-4 border-[7px] md:border-[10px] border-brand-orange/10 rounded-[1.8rem] md:rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 hidden sm:block"></div>

            {/* Accent Circles */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-orange rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse"></div>
          </div>

          {/* VIDEO 3 */}
          <div className="relative group md:col-span-2 lg:col-span-1">
            <div className="relative z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl border-[6px] md:border-[8px] border-white h-[480px] md:h-[600px]">
              <video
                src="https://cdn.builder.io/o/assets%2F9fa28e4ba43741898d22926f7eeb39e4%2Fcfae64a7f5e64b5f8991508085e04289?alt=media&token=e68a3406-a142-4c9b-864e-e7edf1f3118f&apiKey=9fa28e4ba43741898d22926f7eeb39e4"
                poster="https://cdn.builder.io/api/v1/image/assets%2Fa2e43899c4e842b38b1eecb15d7b8214%2F7536537f564e441bbfc3d9a03297a703?format=webp&width=800&height=1200"
                controls
                className="w-full h-full object-contain bg-black"
              />
            </div>

            {/* Decorative Frames */}
            <div className="absolute -inset-3 md:-inset-4 border-[7px] md:border-[10px] border-brand-orange/10 rounded-[1.8rem] md:rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 hidden sm:block"></div>

            {/* Accent Circles */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-orange rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse"></div>
          </div>

          {/* VIDEO 4 - CORONA SOBRE IMPLANTES */}
          <div className="relative group">
            <div className="relative z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl border-[6px] md:border-[8px] border-white h-[480px] md:h-[600px]">
              <video
                src="https://cdn.builder.io/o/assets%2Fd6f1fccefc56426fa1191956342a4c76%2F821ad3e3ea954855872152073b1429d9?alt=media&token=8a280407-8de0-4649-863f-bfe685d4157f&apiKey=d6f1fccefc56426fa1191956342a4c76"
                controls
                className="w-full h-full object-contain bg-black"
              />
            </div>

            {/* Decorative Frames */}
            <div className="absolute -inset-3 md:-inset-4 border-[7px] md:border-[10px] border-brand-orange/10 rounded-[1.8rem] md:rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 hidden sm:block"></div>

            {/* Accent Circles */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-brand-orange rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse"></div>
          </div>
        </div>

        {/* CONTENT SECTION */}
        <div className="space-y-10 md:space-y-12">

          {/* TikTok CTA */}
          <div className="group bg-gradient-to-br from-brand-orange to-brand-orange/85 p-10 md:p-12 rounded-[2.5rem] md:rounded-[3rem] shadow-lg border-4 border-white relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

            <div className="relative z-10">
              <div className="flex items-start space-x-4 md:space-x-6 mb-6">
                <span className="text-4xl md:text-5xl flex-shrink-0">🎵</span>
                <h3 className="font-display text-2xl md:text-3xl text-gray-900 uppercase tracking-tight leading-tight">Más contenido en TikTok</h3>
              </div>

              <p className="text-gray-900 font-medium text-sm md:text-base leading-relaxed mb-8 max-w-2xl">
                Encuentra todos nuestros casos de éxito en implantes dentales, videos de transformaciones dentales reales y consejos expertos de implantología en nuestro perfil de TikTok. Conoce cómo nuestros pacientes han recuperado su confianza y sonrisa.
              </p>

              <a
                href="https://www.tiktok.com/@elsolar.clinicadental"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-white text-brand-orange px-7 md:px-10 py-3 md:py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:scale-105 transition-all shadow-lg"
              >
                <span>Ir a TikTok</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>

          {/* CASOS DE ÉXITO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {cases.map((caseItem, index) => (
              <div
                key={index}
                className="group bg-white p-8 md:p-10 rounded-[2.5rem] shadow-lg border-2 border-gray-100 hover:border-brand-orange hover:shadow-xl transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-28 h-28 bg-brand-orange/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-4">
                    <div className="text-4xl flex-shrink-0">{caseItem.icon}</div>
                    <h4 className="text-brand-orange font-display text-lg md:text-xl uppercase tracking-tight leading-tight pt-1">
                      {caseItem.title}
                    </h4>
                  </div>
                  <p className="text-gray-600 font-medium text-sm md:text-base leading-relaxed flex-grow">
                    {caseItem.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA FINAL */}
          <div className="bg-brand-green/10 border-l-[8px] md:border-l-[12px] border-brand-green p-8 md:p-10 rounded-r-[2.5rem] md:rounded-r-[3rem] relative group hover:bg-brand-green/15 transition-all">
            <div className="relative z-10">
              <p className="text-gray-800 text-sm md:text-base font-semibold leading-relaxed mb-6">
                <span className="text-brand-green font-black">¿No esperes más!</span> Agendar tu cita de evaluación hoy y descubre cómo podemos transformar tu sonrisa con implantes dentales.
              </p>
              <a
                href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Me%20interesan%20los%20implantes%20dentales.%20¿Cuándo%20puedo%20agendar%20una%20consulta?"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-brand-green text-white px-7 md:px-10 py-3 md:py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs hover:scale-105 transition-all shadow-green-glow"
              >
                <span>Agendar Ahora</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImplantologyCases;
