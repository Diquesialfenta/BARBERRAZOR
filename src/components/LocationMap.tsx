import React from "react";
import { MapPin, Compass, Car, HelpCircle, Navigation, ExternalLink, Train } from "lucide-react";
import { motion } from "motion/react";

export default function LocationMap() {
  const addressQuery = encodeURIComponent("Ernesto diez Canseco 160, Miraflores, Lima, Peru");
  const inlineMapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.8643883017646!2d-77.0289133!3d-12.1214044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8188ea6de33%3A0xe5457ef4e4bdfda7!2sCalle%20Diez%20Canseco%20160%2C%20Miraflores%2015074!5e0!3m2!1ses-419!2spe!4v1700000000000!5m2!1ses-419!2spe`;

  return (
    <section id="ubicacion" className="py-24 bg-[#0B0B0C] border-t border-zinc-900 relative">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-zinc-800/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-zinc-400 font-sans text-xs uppercase tracking-[0.2em] font-bold">Ubícanos Fácilmente</span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 tracking-tight">
            Ubicación <span className="text-zinc-500 font-light">& Cómo Llegar</span>
          </h2>
          <div className="h-px w-20 bg-zinc-800 mx-auto mt-4 mb-4" />
          <p className="font-sans text-zinc-400 text-sm sm:text-base leading-relaxed">
            Estamos ubicados en el corazón de Miraflores, una de las zonas más seguras y accesibles de Lima. Ven y disfruta de una experiencia única mientras cuidamos de tu estilo.
          </p>
        </motion.div>

        {/* Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map Left Block - Details & Directions */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            
            {/* Address Card */}
            <motion.div 
              whileHover={{ y: -3 }}
              className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl space-y-4 transition-all duration-300"
            >
              <div className="flex items-start gap-3">
                <div className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-lg shrink-0">
                  <MapPin className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-white text-base">Nuestra Sede Central</h4>
                  <p className="font-sans text-zinc-300 text-sm mt-1">Ernesto diez Canseco 160</p>
                  <p className="font-sans text-zinc-400 text-xs">Miraflores, Lima 15074 — Perú</p>
                  <p className="font-sans text-xs text-zinc-400 font-semibold mt-2">Referencia: A solo 2 cuadras del icónico Parque Kennedy y paralela a la Av. Larco.</p>
                </div>
              </div>

              {/* Direct GPS Button Links */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`https://www.google.com/maps/search/?api=1&query=${addressQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 duration-300 py-3 rounded text-center font-sans font-bold text-xs uppercase tracking-wider bg-zinc-900 border border-zinc-850 text-zinc-350 hover:text-white hover:border-zinc-700 cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 text-zinc-400" />
                  Google Maps
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`https://waze.com/ul?q=Ernesto%20diez%20Canseco%20160%20Miraflores`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 duration-300 py-3 rounded text-center font-sans font-bold text-xs uppercase tracking-wider bg-zinc-900 border border-zinc-850 text-zinc-350 hover:text-white hover:border-zinc-700 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                  Abrir en Waze
                </motion.a>
              </div>
            </motion.div>

            {/* Travel Directions Cards */}
            <motion.div 
              whileHover={{ y: -3 }}
              className="bg-zinc-950 border border-zinc-900 p-6 rounded-xl space-y-4 flex-grow transition-all duration-300"
            >
              <h4 className="font-sans font-extrabold text-white text-xs uppercase tracking-[0.2em] border-b border-zinc-900 pb-2 select-none">Guía de Acceso</h4>
              
              <div className="space-y-4">
                {/* Car directions */}
                <div className="flex gap-3">
                  <Car className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-sans font-bold text-zinc-300 text-xs uppercase tracking-wider">En Auto / Estacionamiento</h5>
                    <p className="font-sans text-zinc-500 text-xs mt-0.5">
                      Fácil llegada desde la Vía Expresa (salida Benavides o Ricardo Palma). Contamos con estacionamiento público vigilado Justo al frente del estudio y zonas azules habilitadas en la misma calle Diez Canseco.
                    </p>
                  </div>
                </div>

                {/* Train directions */}
                <div className="flex gap-3">
                  <Train className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-sans font-bold text-zinc-300 text-xs uppercase tracking-wider">Metropolitano / Transporte Público</h5>
                    <p className="font-sans text-zinc-500 text-xs mt-0.5">
                      Bájate en la Estación Ricardo Palma del Metropolitano. Camina 3 cuadras hacia el Ovalo de Miraflores y dobla a la izquierda en la calle Diez Canseco. Nos verás en la cuadra 1, fachada con iluminación Razor en luces.
                    </p>
                  </div>
                </div>

                {/* Safety notes */}
                <div className="flex gap-3">
                  <Compass className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-sans font-bold text-zinc-300 text-xs uppercase tracking-wider">Conserjería de Bienvenida</h5>
                    <p className="font-sans text-zinc-500 text-xs mt-0.5">
                      ¿No encuentras el local? Llámanos al <strong className="text-zinc-300">+51 950 740 998</strong> y un miembro del staff de Razor saldrá a recibirte o guiarte a la puerta del estudio.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

          </motion.div>

          {/* Map Right Block - High Quality Smooth Iframe */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden min-h-[400px] relative shadow-xl"
          >
            {/* Custom Neon Glow frame accents */}
            <div className="absolute inset-0 z-0">
              <iframe
                title="Google Maps - Razor Barber Studio"
                src={inlineMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.9) invert(0.9) contrast(1.2)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full opacity-75"
              />
            </div>

            {/* Safe zone overlay info badge in corners */}
            <div className="absolute bottom-4 left-4 z-10 bg-[#0B0B0C]/90 backdrop-blur-md border border-zinc-800 px-3 py-1.5 rounded-lg text-[10px] font-sans text-zinc-300 font-semibold tracking-wider flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-zinc-400 animate-ping" />
              <span>Zona Segura (Miraflores, Lima)</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
