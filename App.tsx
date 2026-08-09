import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Team from './components/Team';
import Spaces from './components/Spaces';
import Technology from './components/Technology';
import Services from './components/Services';
import ImplantologyCases from './components/ImplantologyCases';
import ContactFooter from './components/ContactFooter';

const App: React.FC = () => {
  return (
    <div className="flex flex-col selection:bg-brand-green selection:text-white bg-white relative" style={{ zoom: 0.9 }}>
      <Navbar />
      <main className="flex-grow relative">
        {/* Decorative elements across the whole page to boost branding */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
           <div className="absolute top-[15%] -left-[10%] w-[40vw] h-[40vw] bg-brand-green/5 rounded-full blur-[120px]"></div>
           <div className="absolute bottom-[10%] -right-[10%] w-[35vw] h-[35vw] bg-brand-orange/5 rounded-full blur-[120px]"></div>
        </div>

        {/* Contenedor principal de secciones */}
        <div className="relative z-10">
          <Hero />
          <About />
          <Team />
          <Spaces />
          <Technology />
          <Services />
          <ImplantologyCases />
          <ContactFooter />
        </div>
      </main>

      {/* Botón Flotante de WhatsApp - Premium Ultra Design - FIXED */}
      <div className="fixed bottom-8 right-8 z-[100] group">
        {/* Mensaje emergente animado */}
        <div className="absolute bottom-full right-0 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 pointer-events-none">
          <div className="bg-white px-6 py-3 rounded-3xl shadow-2xl border-2 border-[#25D366] relative whitespace-nowrap">
            <div className="absolute -bottom-2 right-6 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
            <p className="text-gray-800 font-bold text-sm">¡Hola! ¿Cómo podemos ayudarte?</p>
          </div>
        </div>

        {/* Anillos de pulso exteriores */}
        <div className="absolute inset-0 w-24 h-24 rounded-full border-2 border-[#25D366]/30 animate-pulse"></div>
        <div className="absolute inset-3 w-20 h-20 rounded-full border-2 border-[#25D366]/20 animate-pulse" style={{ animationDelay: '0.2s' }}></div>

        {/* Botón principal */}
        <a href="https://wa.me/51940491201?text=Hola%20El%20Solar.%20Me%20gustaría%20consultar%20sobre%20sus%20servicios%20dentales." target="_blank" rel="noopener noreferrer" className="relative w-16 h-16 bg-gradient-to-br from-[#128C7E] via-[#25D366] to-[#20BA63] text-white rounded-full shadow-2xl hover:shadow-[0_20px_50px_rgba(37,211,102,0.7)] active:scale-95 transition-all duration-300 flex items-center justify-center overflow-hidden group/btn cursor-pointer hover:scale-110">
          {/* Anillo animado interior */}
          <span className="absolute inset-0 rounded-full border-3 border-white/30 animate-spin" style={{ animationDuration: '3s' }}></span>

          {/* Punto central pulsante */}
          <span className="absolute w-2 h-2 bg-white rounded-full animate-pulse"></span>

          {/* Icono de WhatsApp */}
          <svg className="w-8 h-8 relative z-10 group-hover/btn:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.207L6.233 18.25l3.22-.942c.812.445 1.708.68 2.578.681 3.181 0 5.767-2.586 5.768-5.767 0-3.18-2.585-5.766-5.768-5.766zM15.44 14.156c-.194.545-1.127 1.01-1.554 1.076-.39.06-.884.094-2.434-.528-1.547-.621-2.545-2.193-2.622-2.296-.078-.103-.63-.838-.63-1.597 0-.76.398-1.134.54-1.288.142-.154.31-.193.414-.193h.298c.096 0 .225-.036.35.263.13.31.446 1.085.485 1.162.039.077.065.167.013.27-.052.103-.078.167-.156.257-.077.09-.161.203-.23.272-.077.077-.158.162-.068.315.09.153.4.66.86 1.066.592.524 1.088.687 1.244.764.156.077.247.064.338-.04.09-.104.389-.452.493-.605.103-.154.207-.128.35-.077.143.051.907.428 1.063.506.155.077.259.116.297.18.039.064.039.373-.156.918z" />
          </svg>

          {/* Efecto brillo/shine superior */}
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500"></div>

          {/* Efecto destello lateral */}
          <div className="absolute top-0 -right-full w-full h-full bg-gradient-to-l from-white/20 to-transparent group-hover/btn:right-full transition-all duration-700"></div>
        </a>

        {/* Badge de notificación */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
          <span className="text-white text-[10px] font-black">1</span>
        </div>
      </div>

      {/* Inyección de CSS personalizado para animaciones adicionales */}
      <style>{`
        @keyframes float-pulse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(37, 211, 102, 0.5); }
          50% { box-shadow: 0 0 40px rgba(37, 211, 102, 0.8); }
        }

        @keyframes ring-pulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default App;
