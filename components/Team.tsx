import React from 'react';

const Team: React.FC = () => {
  return (
    <section className="relative py-32 bg-gray-50 overflow-hidden">
      {/* BACKGROUND GRAPHICS */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent"></div>
      <div className="absolute top-1/2 left-0 w-full h-1 bg-brand-orange/20 -translate-y-1/2"></div>
      
      {/* Large Decorative Text */}
      <div className="absolute bottom-10 left-10 select-none pointer-events-none opacity-[0.03]">
        <h2 className="text-[25rem] font-display leading-none">TEAM</h2>
      </div>

      <div className="max-w-[1600px] mx-auto px-10 md:px-14 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-20 items-center">

          {/* IMAGE SIDE - Aggressive Masking */}
          <div className="lg:col-span-6 relative">
            <div className="relative group">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 md:-inset-6 border-[10px] md:border-[16px] border-brand-green/10 rounded-[3rem] md:rounded-[5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 hidden sm:block"></div>
              <div className="absolute -inset-4 md:-inset-6 border-[10px] md:border-[16px] border-brand-orange/10 rounded-[3rem] md:rounded-[5rem] -rotate-3 group-hover:rotate-0 transition-transform duration-700 delay-100 hidden sm:block"></div>
              
              {/* Main Image Container */}
              <div className="relative z-10 aspect-[4/5] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-[8px] md:border-[12px] border-white ring-1 ring-gray-200">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F35e0e75a62d844d7a21b530719ef9b60%2F098a4ed8166e4931a60fbc073f466f62"
                  alt="Especialistas El Solar"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                
                {/* Floating Badge on Image */}
                <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 bg-white/90 backdrop-blur-md p-3 md:p-6 rounded-2xl md:rounded-3xl shadow-xl border-l-6 md:border-l-8 border-brand-green max-w-[160px] md:max-w-[200px] animate-fade-in-up">
                  <p className="text-[9px] md:text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Certificación</p>
                  <p className="text-brand-green font-bold text-sm md:text-lg leading-tight uppercase">Calidad de Clase Mundial</p>
                </div>
              </div>

              {/* Accent Circles */}
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-brand-orange rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-pulse"></div>
            </div>
          </div>

          {/* TEXT SIDE */}
          <div className="lg:col-span-6 space-y-6 md:space-y-12">
            <div className="animate-fade-in-up">
              <span className="inline-block py-1.5 px-4 md:py-2 md:px-6 rounded-full bg-brand-green text-white text-[9px] md:text-xs font-black uppercase tracking-[0.3em] mb-4 md:mb-6 shadow-green-glow">
                Nuestros Especialistas
              </span>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-7xl text-gray-900 leading-[1.1] uppercase mb-4 md:mb-8">
                Formación <br />
                <span className="text-gradient">Internacional</span>
              </h2>

              <div className="w-28 md:w-40 h-3 bg-brand-orange rounded-full mb-6 md:mb-10 shadow-[0_0_20px_rgba(251,192,45,0.5)]"></div>

              <p className="text-sm sm:text-xl lg:text-2xl text-gray-600 leading-relaxed font-medium">
                En <span className="text-gray-900 font-extrabold">El Solar</span>, no solo cuidamos tu sonrisa; aplicamos ciencia de vanguardia perfeccionada en el extranjero.
              </p>
            </div>

            {/* Academic Pedigree - Aggressive Design */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              <div className="group bg-white p-5 md:p-8 rounded-[2.5rem] md:rounded-[3rem] shadow-lg border border-gray-100 hover:border-brand-green transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-brand-green/5 rounded-full -mr-8 md:-mr-10 -mt-8 md:-mt-10 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-2 md:space-x-4 mb-3 md:mb-4">
                    <img src="https://cdn.builder.io/api/v1/image/assets%2F9fa28e4ba43741898d22926f7eeb39e4%2F4b0e69c63c1c4e90a663d68e02eb476b?format=webp&width=100" alt="Bandera Brasil" className="w-6 md:w-8 h-4 md:h-5 rounded-sm object-cover" />
                    <h4 className="text-brand-green font-display text-lg md:text-xl uppercase tracking-tighter">Brasil</h4>
                  </div>
                  <p className="text-gray-500 font-medium text-sm md:text-lg leading-snug">
                    Especialización en estética e implantes dentales
                  </p>
                </div>
              </div>

              <div className="group bg-white p-5 md:p-8 rounded-[2.5rem] md:rounded-[3rem] shadow-lg border border-gray-100 hover:border-brand-orange transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-brand-orange/5 rounded-full -mr-8 md:-mr-10 -mt-8 md:-mt-10 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-2 md:space-x-4 mb-3 md:mb-4">
                    <img src="https://cdn.builder.io/api/v1/image/assets%2F9fa28e4ba43741898d22926f7eeb39e4%2F4f76bd645602445282e92cd205f8eaac?format=webp&width=100" alt="Bandera Colombia" className="w-6 md:w-8 h-4 md:h-5 rounded-sm object-cover" />
                    <h4 className="text-brand-orange font-display text-lg md:text-xl uppercase tracking-tighter">Colombia</h4>
                  </div>
                  <p className="text-gray-500 font-medium text-sm md:text-lg leading-snug">
                    Especialización en estética dental avanzada
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-brand-green/10 border-l-[8px] md:border-l-[12px] border-brand-green p-5 md:p-10 rounded-r-[2.5rem] md:rounded-r-[3rem] relative group hover:bg-brand-green/15 transition-all">
              <p className="text-gray-800 text-sm md:text-xl font-semibold leading-relaxed">
                "Nuestros cirujanos dentistas han adquirido habilidades y conocimientos actualizados para ofrecer tratamientos de <span className="text-brand-green font-black">Alta Complejidad</span> con resultados garantizados."
              </p>
              <div className="absolute bottom-3 md:bottom-4 right-4 md:right-8 flex space-x-2">
                <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-brand-orange"></div>
                <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-brand-green"></div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-2 md:pt-4">
                <div className="flex flex-col">
                    <span className="text-3xl md:text-4xl font-display text-gray-900">+15</span>
                    <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">Años de Exp.</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-3xl md:text-4xl font-display text-gray-900">100%</span>
                    <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">Autorizados</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-3xl md:text-4xl font-display text-brand-green">+3000</span>
                    <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">Pacientes</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-3xl md:text-4xl font-display text-brand-orange">+500</span>
                    <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">Implantes</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
