import React from "react";
import { Sparkles, Calendar, BadgePercent, Gift, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

interface PromoProps {
  onBookNow: () => void;
}

export default function PromoBanner({ onBookNow }: PromoProps) {
  return (
    <section id="promociones" className="py-20 bg-[#070708] relative overflow-hidden">
      {/* Decorative colored glow orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-zinc-800/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-zinc-900/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-gradient-to-r from-zinc-950 via-[#0E0E0F] to-zinc-950 border border-zinc-900 rounded-xl p-8 md:p-12 shadow-2xl shadow-black"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Promo Pitch Description */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 font-sans tracking-widest font-bold uppercase select-none">
                <BadgePercent className="w-3.5 h-3.5 text-purple-400" />
                Beneficio Exclusivo del Cliente
              </span>
              
              <h3 className="text-3xl md:text-5xl font-display font-extrabold text-white leading-tight">
                Potencia tu Imagen con <span className="text-purple-400">Asesoría de Visajismo</span>
              </h3>
              
              <p className="font-sans text-zinc-400 leading-relaxed text-sm md:text-base">
                El visajismo no es solo un corte; es un análisis profundo de la estructura ósea de tu rostro, la dirección de crecimiento de tu cabello y las facciones de tu rostro para resaltar tu mejor versión. Con nuestros paquetes premium de <strong>+ ASESORÍA</strong>, diseñamos tu estilo definitivo.
              </p>

              {/* Steps or Rules */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <motion.div 
                  whileHover={{ x: 3 }}
                  className="flex gap-3 transition-colors duration-300"
                >
                  <div className="shrink-0 w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-sans font-extrabold text-zinc-300">
                    1
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-zinc-200 text-sm">Paso Inicial</h4>
                    <p className="font-sans text-xs text-zinc-400 mt-1">Elige cualquier servicio de la línea "+ ASESORÍA".</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 3 }}
                  className="flex gap-3 transition-colors duration-300"
                >
                  <div className="shrink-0 w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-sans font-extrabold text-zinc-300">
                    2
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-zinc-200 text-sm">Premio a tu Fidelidad</h4>
                    <p className="font-sans text-xs text-zinc-400 mt-1">Tu próximo corte Razor BASIC costará únicamente <strong>S/ 60.00</strong>.</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Glowing Promo Price Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <motion.div 
                whileHover={{ y: -5, scale: 1.01, boxShadow: "0 25px 50px -12px rgba(139, 92, 246, 0.15)" }}
                className="relative p-8 rounded-xl bg-[#000001] border border-zinc-900 shadow-2xl shadow-black overflow-hidden text-center max-w-sm mx-auto transition-all duration-300"
              >
                <div className="absolute top-0 right-0 p-1.5 sm:p-2 bg-white text-[#0B0B0C] font-sans font-black text-[7px] sm:text-[10px] uppercase tracking-widest rounded-bl-lg select-none">
                  Ahorro Garantizado
                </div>
                
                <h4 className="font-sans text-zinc-400 text-xs font-bold uppercase tracking-[0.2em] mb-2">Próxima Visita</h4>
                
                <div className="flex items-baseline justify-center gap-1 my-4">
                  <span className="font-sans text-zinc-500 text-xl font-medium">S/</span>
                  <span className="font-sans text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 text-6xl font-extrabold tracking-tighter">60</span>
                  <span className="font-sans text-zinc-400 text-sm">.00</span>
                </div>

                <p className="font-sans text-xs text-zinc-400 font-semibold mb-6">
                  ¡Solo S/ 60.00 soles en lugar del precio estándar al recibir tu tarjeta de asesoría!
                </p>

                <div className="space-y-4">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onBookNow}
                    className="w-full py-3 bg-white hover:bg-zinc-200 text-[#0B0B0C] font-sans font-bold uppercase tracking-widest text-xs rounded shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    Adquirir Paquete + Asesoría
                  </motion.button>
                  <p className="font-sans text-[10px] text-zinc-500 flex items-center justify-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    Validez de 45 días tras tu primera cita de asesoría.
                  </p>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
