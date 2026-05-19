import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Calendar, MapPin, Phone, Scissors, Star, Sparkles } from "lucide-react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  const handleScrollTo = (id: string) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#070708]">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=60&w=800"
          alt="Razor Barber Studio interior"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30"
          loading="eager"
        />
        {/* Dark radial glow and linear black gradients targeting purple aesthetics */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C] via-transparent to-[#0B0B0C]" />
        
        {/* Soft elegant metallic-white and minimal purple glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-zinc-800/10 rounded-full blur-[140px] pointer-events-none overflow-hidden" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-purple-900/5 rounded-full blur-[100px] pointer-events-none overflow-hidden" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        {/* Tag Premium Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-zinc-950 border border-zinc-900 text-[11px] text-zinc-300 font-sans font-semibold uppercase tracking-[0.2em] mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Experiencia Premium en Miraflores</span>
        </motion.div>

        {/* Studio Name Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-6xl md:text-8xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-400 tracking-tight leading-none mb-4 animate-fade"
        >
          RAZOR
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-white to-zinc-400 text-3xl sm:text-5xl md:text-6xl mt-2 tracking-widest font-sans font-light">
            BARBER <span className="text-purple-400 font-semibold uppercase">STUDIO</span>
          </span>
        </motion.h1>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-2xl font-serif text-zinc-300 italic max-w-2xl mx-auto mb-3"
        >
          "Donde la imagen se construye con detalle"
        </motion.p>

        {/* Specific Specialties Bullets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex justify-center items-center gap-4 sm:gap-6 text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.25em] text-zinc-400 mb-10"
        >
          <span className="hover:text-white transition-colors cursor-default">Cortes</span>
          <span className="h-1.5 w-1.5 rounded-full bg-purple-500/80 animate-pulse" />
          <span className="hover:text-white transition-colors cursor-default">Barbas</span>
          <span className="h-1.5 w-1.5 rounded-full bg-purple-500/80 animate-pulse" />
          <span className="hover:text-white transition-colors cursor-default">Estilo</span>
        </motion.div>

        {/* Interactive action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-20"
        >
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleScrollTo("#contacto-form")}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-white hover:bg-zinc-200 text-[#0B0B0C] font-sans font-bold uppercase tracking-widest text-xs rounded shadow-lg transition-all duration-300 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Reservar Cita Online
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleScrollTo("#servicios")}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-zinc-950/80 hover:bg-zinc-900 text-zinc-100 hover:text-white border border-zinc-900 hover:border-zinc-800 font-sans font-bold uppercase tracking-widest text-xs rounded transition-all duration-300 cursor-pointer"
          >
            <Scissors className="w-4 h-4 text-zinc-400" />
            Ver Catálogo de Servicios
          </motion.button>
        </motion.div>

        {/* Contact Strip Cards at the bottom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto border border-zinc-900 bg-zinc-950/85 backdrop-blur-md rounded-xl p-6 shadow-2xl shadow-black/80 text-left"
        >
          <motion.div 
            whileHover={{ y: -3 }}
            className="flex items-start gap-4 border-b md:border-b-0 md:border-r border-zinc-900/80 pb-4 md:pb-0 md:pr-4 transition-all duration-300"
          >
            <div className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-lg">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="font-sans font-bold text-xs uppercase text-zinc-500 tracking-wider">Dirección</p>
              <p className="font-sans font-medium text-zinc-100 text-sm mt-1">Ernesto diez Canseco 160</p>
              <p className="font-sans text-xs text-zinc-500">Miraflores, Lima - Perú</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -3 }}
            className="flex items-start gap-4 border-b md:border-b-0 md:border-r border-zinc-900/80 pb-4 md:pb-0 md:pr-4 transition-all duration-300"
          >
            <div className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-lg">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="font-sans font-bold text-xs uppercase text-zinc-400 tracking-wider">Llamar / WhatsApp</p>
              <p className="font-sans font-medium hover:text-purple-350 text-zinc-100 text-sm mt-1">
                <a href="https://wa.me/51950740998" target="_blank" rel="noopener noreferrer">+51 950 740 998</a>
              </p>
              <p className="font-sans text-xs text-zinc-500">Atención inmediata o directa</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -3 }}
            className="flex items-start gap-4 transition-all duration-300"
          >
            <div className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-lg">
              <Star className="w-5 h-5 fill-zinc-500/20" />
            </div>
            <div>
              <p className="font-sans font-bold text-xs uppercase text-zinc-400 tracking-wider">Horario de Atención</p>
              <p className="font-sans font-medium text-zinc-100 text-sm mt-1">Lun - Sáb: 9:00 AM - 9:00 PM</p>
              <p className="font-sans text-xs text-zinc-500">Domingos: Previa cita reservada</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Elegant visual separation */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#0B0B0C] to-transparent z-10" />
    </section>
  );
}
