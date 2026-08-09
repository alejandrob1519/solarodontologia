import React from 'react';

const Technology: React.FC = () => {
  const steps = [
    {
      id: "01",
      title: "Escáner Digital",
      desc: "Precisión suiza de clase mundial. Capturamos imágenes 3D exactas de tu boca, eliminando la incomodidad de los moldes de pasta tradicionales.",
      color: "bg-brand-green",
      borderColor: "border-brand-green/20",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: "02",
      title: "Radiografía Digital",
      desc: "Evaluación inmediata con mínima radiación. Permite un diagnóstico preciso en segundos, visualizado directamente en nuestras pantallas HD.",
      color: "bg-brand-orange",
      borderColor: "border-brand-orange/20",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
        </svg>
      )
    },
    {
      id: "03",
      title: "Esterilización de Élite",
      desc: "Protocolos estrictos de bioseguridad. Utilizamos autoclaves de última generación para garantizar que cada instrumento esté 100% estéril.",
      color: "bg-brand-green",
      borderColor: "border-brand-green/20",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: "04",
      title: "Motor de Implantes",
      desc: "Cirugía guiada de alta precisión. Tecnología diseñada para la inserción perfecta del sistema Straumann, acortando tiempos de recuperación.",
      color: "bg-brand-orange",
      borderColor: "border-brand-orange/20",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: "05",
      title: "Planificación 3D de Implantes Dentales",
      desc: "Analizamos tu tomografía en 3D para planificar cada implante con máxima precisión, reduciendo riesgos y mejorando el resultado final.",
      color: "bg-brand-green",
      borderColor: "border-brand-green/20",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M9 20h6a2 2 0 002-2V7a2 2 0 00-2-2H9a2 2 0 00-2 2v11a2 2 0 002 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 8h4M10 11h4M10 14h4M10 17h2" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative py-44 bg-white overflow-hidden">
      {/* BACKGROUND ELEMENTS - Colores sutiles pero presentes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-green/5 -z-10 transform skew-x-[-10deg] translate-x-20"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="tech-dots" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#88c440" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#tech-dots)" />
        </svg>
      </div>

      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 relative z-10">
        
        {/* TITULO MEJORADO - Sin cortes y con escala refinada */}
        <div className="mb-16 md:mb-32 relative">
          <div className="inline-block relative w-full sm:w-auto">
            <div className="bg-brand-green py-5 md:py-8 px-6 md:px-14 lg:px-20 rounded-tr-[3rem] md:rounded-tr-[5rem] rounded-bl-[3rem] md:rounded-bl-[5rem] shadow-green-glow border-b-6 md:border-b-8 border-white/20 relative z-10">
              <h2 className="flex flex-col md:flex-row md:items-baseline">
                <span className="font-script text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-white mr-0 md:mr-8 mb-2 md:mb-0">
                  Profesionalismo y
                </span>
                {/* Tamaño ajustado para evitar saturación y cortes */}
                <span className="font-display text-2xl sm:text-4xl md:text-6xl lg:text-7xl text-gray-900 uppercase tracking-tighter break-words md:whitespace-nowrap overflow-visible">
                  Tecnología
                </span>
              </h2>
            </div>
            {/* Acento naranja más visible */}
            <div className="absolute -bottom-4 md:-bottom-6 -right-6 md:-right-10 w-28 md:w-40 h-6 md:h-8 bg-brand-orange rounded-full shadow-orange-glow z-20"></div>
          </div>

          <div className="mt-8 md:mt-14 max-w-4xl border-l-6 md:border-l-8 border-brand-orange pl-4 md:pl-8">
            <p className="text-sm sm:text-xl md:text-2xl text-gray-500 font-medium leading-relaxed">
              En <span className="text-gray-900 font-black">El Solar Odontología</span> utilizamos tecnología digital avanzada para planificar cada tratamiento con precisión. Trabajamos con sistemas de implantes dentales de clase mundial como <span className="text-brand-green font-black">Straumann</span>, reconocidos por su seguridad, durabilidad y resultados estéticos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 lg:gap-24 items-start">

          {/* IMAGE SIDE - Estilo "Frame" sólido */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-4 md:-inset-6 border-[10px] md:border-[15px] border-brand-green/10 rounded-[2.5rem] md:rounded-[4rem] rotate-3 group-hover:rotate-0 transition-all duration-700 hidden sm:block"></div>
            <div className="relative z-10 aspect-[3.5/4] rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl border-[10px] md:border-[15px] border-white">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2F35e0e75a62d844d7a21b530719ef9b60%2F6d0c3aa49f734e81b55cf4e85e4c9e9a?format=webp&width=800&height=1200"
                alt="Tecnología Dental Avanzada"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-10 left-10 right-10 text-white">
                <p className="text-brand-orange font-black uppercase tracking-widest text-[10px] mb-2">Workflow Digital</p>
                <h4 className="font-display text-3xl uppercase tracking-tighter">Precisión Absoluta</h4>
              </div>
            </div>
            {/* Floating decoration circle */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-orange/20 rounded-full blur-2xl animate-pulse"></div>
          </div>

          {/* INFO SIDE - Más ordenado y con colores sólidos */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            {steps.map((step) => (
              <div key={step.id} className={`group bg-white p-5 md:p-8 rounded-[2rem] md:rounded-[3rem] border-2 ${step.borderColor} shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2`}>
                <div className="flex items-center justify-between mb-5 md:mb-8">
                  <div className={`${step.color} w-12 md:w-16 h-12 md:h-16 rounded-[1.2rem] md:rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-12 transition-transform text-2xl md:text-3xl`}>
                    {step.icon}
                  </div>
                  <span className="text-3xl md:text-4xl font-display text-gray-100 group-hover:text-gray-200 transition-colors">
                    {step.id}
                  </span>
                </div>

                <h4 className="font-display text-lg md:text-xl text-gray-900 uppercase tracking-tight mb-2 md:mb-4 group-hover:text-brand-green transition-colors">
                  {step.title}
                </h4>

                <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium">
                  {step.desc}
                </p>

                {/* Decorative dot */}
                <div className="mt-4 md:mt-6 flex">
                  <div className={`h-1.5 w-8 md:w-12 rounded-full ${step.color} opacity-30`}></div>
                </div>
              </div>
            ))}

          </div>

        </div>
      </div>

      {/* Background decoration text */}
      <div className="absolute top-1/2 left-0 w-full text-center pointer-events-none opacity-[0.02] select-none">
        <span className="text-[25rem] font-display uppercase leading-none">EL SOLAR</span>
      </div>
    </section>
  );
};

export default Technology;
