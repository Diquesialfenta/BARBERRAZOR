import React, { useState } from "react";
import { SERVICES } from "../data/services";
import { ServiceItem } from "../types";
import { Check, Info, Sparkles, Star, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<"all" | "regular" | "asesoria">("all");

  const filteredServices = SERVICES.filter((service) => {
    if (activeTab === "regular") return !service.hasAsesoria;
    if (activeTab === "asesoria") return service.hasAsesoria;
    return true;
  });

  return (
    <section id="servicios" className="py-24 bg-[#0B0B0C] border-t border-zinc-900 relative">
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-zinc-800/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-zinc-400 font-sans text-xs uppercase tracking-[0.2em] font-bold">Catálogo de Alta Peluquería</span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 tracking-tight">
            Nuestros Paquetes <span className="text-zinc-500 font-light">& Servicios</span>
          </h2>
          <div className="h-px w-20 bg-zinc-800 mx-auto mt-4 mb-4" />
          <p className="font-sans text-zinc-400 text-sm sm:text-base">
            Cada servicio incluye productos de la más alta calidad internacional, barberos expertos con visión de visajismo y una atención personalizada milimétrica.
          </p>
        </motion.div>

        {/* Filters / Tabs Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex bg-zinc-950 p-1 rounded-lg border border-zinc-900">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 sm:px-6 py-2.5 rounded-md font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === "all"
                  ? "bg-white text-[#0B0B0C]"
                  : "text-zinc-400 hover:text-white border border-transparent"
              }`}
            >
              Todos los Servicios
            </button>
            <button
              onClick={() => setActiveTab("regular")}
              className={`px-4 sm:px-6 py-2.5 rounded-md font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === "regular"
                  ? "bg-white text-[#0B0B0C]"
                  : "text-zinc-400 hover:text-white border border-transparent"
              }`}
            >
              Línea Classic
            </button>
            <button
              onClick={() => setActiveTab("asesoria")}
              className={`px-4 sm:px-6 py-2.5 rounded-md font-sans font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeTab === "asesoria"
                  ? "bg-white text-[#0B0B0C]"
                  : "text-zinc-400 hover:text-white border border-transparent"
              }`}
            >
              Línea + ASESORÍA
            </button>
          </div>
        </motion.div>

        {/* Promo Quick Info Indicator */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-zinc-950 border-l-4 border-zinc-700 rounded-r-lg max-w-4xl mx-auto p-4 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-zinc-900 text-zinc-400 rounded-md shrink-0 animate-pulse">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-sans font-bold text-[#E4E4E7] text-sm tracking-wide">Beneficio Exclusivo del Visajismo</p>
              <p className="font-sans text-xs text-zinc-400 mt-0.5">
                Si eliges cualquiera de nuestros servicios premium que incluyen <strong className="text-purple-400 font-semibold font-sans">+ ASESORÍA</strong>, ¡tu próxima visita/corte te costará solo <strong className="text-white font-sans font-semibold">S/ 60.00</strong>!
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab("asesoria")}
            className="text-xs uppercase tracking-widest bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-4 py-2 rounded transition-colors whitespace-nowrap cursor-pointer"
          >
            Ver Asesorías
          </button>
        </motion.div>

        {/* Services Grid with Motion Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 25, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`relative flex flex-col justify-between h-full bg-zinc-950 rounded-xl overflow-hidden border transition-all duration-300 group ${
                  service.hasAsesoria
                    ? "border-purple-500/20 shadow-soft-purple-accent hover:border-purple-500/40"
                    : "border-zinc-900 hover:border-zinc-850"
                }`}
              >
                {/* Visual Accent gradient bar */}
                <div
                  className={`h-1 w-full ${
                    service.hasAsesoria
                      ? "bg-purple-500/40"
                      : "bg-zinc-950"
                  }`}
                />

                {/* Card Container Padding */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Badge + ASESORIA */}
                    <div className="flex items-center justify-between min-h-[25px] mb-3">
                      {service.hasAsesoria ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-sans font-bold bg-purple-950/40 text-purple-300 border border-purple-500/20 uppercase tracking-widest">
                          <Star className="w-2.5 h-2.5 fill-purple-400/30 text-purple-400" />
                          + ASESORÍA
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase font-sans tracking-widest text-zinc-500 font-semibold">
                          Especial Razor
                        </span>
                      )}
                      
                      {/* Price tag */}
                      <span className="font-sans font-extrabold text-lg text-zinc-200">
                        S/ {service.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-sans font-bold text-white group-hover:text-purple-300 transition-colors duration-200 uppercase tracking-wide">
                      {service.name.split(" + ")[0]}
                      {service.name.includes("+ ASESORÍA") && (
                        <span className="block text-xs text-purple-400 tracking-widest mt-0.5 font-bold font-sans">+ ASESORÍA</span>
                      )}
                    </h3>

                    {/* Includes bullets */}
                    <ul className="mt-6 space-y-3">
                      {service.includes.map((incl, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-zinc-400 leading-relaxed font-sans">
                          <Check className="w-3.5 h-3.5 text-zinc-400 group-hover:text-purple-400 transition-colors shrink-0 mt-0.5" />
                          <span>{incl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Booking Link / Button inside the card */}
                  <div className="mt-8 pt-6 border-t border-zinc-900">
                    {service.hasAsesoria && (
                      <div className="mb-4 bg-purple-950/20 rounded border border-purple-500/10 p-2 text-[10px] text-purple-300 font-sans">
                        🎁 Próximo corte: <strong>S/ 60.00</strong>
                      </div>
                    )}
                    
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: service.hasAsesoria ? "0 0 20px rgba(255, 255, 255, 0.1)" : "0 0 15px rgba(120, 120, 130, 0.1)" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        const message = `Hola Razor Studio! Me gustaría reservar el servicio ${service.name} (S/ ${service.price.toFixed(2)}). ¿Cuál es la disponibilidad próxima?`;
                        window.open(`https://wa.me/51950740998?text=${encodeURIComponent(message)}`, '_blank');
                      }}
                      className={`w-full flex items-center justify-center gap-2 py-2.5 rounded text-xs select-none font-sans font-bold uppercase tracking-widest transition-all duration-300 ${
                        service.hasAsesoria
                          ? "bg-white text-zinc-950 hover:bg-zinc-200 shadow-lg"
                          : "bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800"
                      }`}
                    >
                      Reservar Servicio
                      <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
