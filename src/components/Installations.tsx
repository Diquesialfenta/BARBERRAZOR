import React, { useState, useEffect } from "react";
import { Camera, RefreshCw, Sparkles, Upload, Eye, Image as ImageIcon } from "lucide-react";
import { motion } from "motion/react";

export default function Installations() {
  // Default curated photos representing the requested layout accurately.
  // The user can keep these or upload their own files which persist inside localStorage.
  const DEFAULT_PHOTOS = {
    wash: "https://cdn.builder.io/api/v1/image/assets%2F00951a6aea6145db831d108bd7a226e4%2Fa03f20225ac34985a9a606a3b155a8c8?format=webp&width=1600&height=2400",
    chair1: "https://cdn.builder.io/api/v1/image/assets%2F00951a6aea6145db831d108bd7a226e4%2Fb818d6a9957a4316bbf531d5f3fb0af7?format=webp&width=1600&height=2400",
    chair2: "https://cdn.builder.io/api/v1/image/assets%2F00951a6aea6145db831d108bd7a226e4%2F4582ff89ab5f4c10bc58182371531d81?format=webp&width=1600&height=2400",
    fullView: "https://cdn.builder.io/api/v1/image/assets%2F00951a6aea6145db831d108bd7a226e4%2F6db2bbc6478e4453908a8e66a3f67a7a?format=webp&width=2400&height=1800"
  };

  const [photos, setPhotos] = useState({
    wash: DEFAULT_PHOTOS.wash,
    chair1: DEFAULT_PHOTOS.chair1,
    chair2: DEFAULT_PHOTOS.chair2,
    fullView: DEFAULT_PHOTOS.fullView
  });

  // Load custom photos from localStorage on mount
  useEffect(() => {
    const savedWash = localStorage.getItem("razor_photo_wash");
    const savedChair1 = localStorage.getItem("razor_photo_chair1");
    const savedChair2 = localStorage.getItem("razor_photo_chair2");
    const savedFullView = localStorage.getItem("razor_photo_fullview");

    if (savedWash || savedChair1 || savedChair2 || savedFullView) {
      setPhotos({
        wash: savedWash || DEFAULT_PHOTOS.wash,
        chair1: savedChair1 || DEFAULT_PHOTOS.chair1,
        chair2: savedChair2 || DEFAULT_PHOTOS.chair2,
        fullView: savedFullView || DEFAULT_PHOTOS.fullView
      });
    }
  }, []);

  const handlePhotoUpload = (key: "wash" | "chair1" | "chair2" | "fullView", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      
      // Update state
      setPhotos(prev => ({
        ...prev,
        [key]: base64Data
      }));

      // Persist in localStorage corresponding keys
      const storageKey = `razor_photo_${key.toLowerCase()}`;
      localStorage.setItem(storageKey, base64Data);
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = (key: "wash" | "chair1" | "chair2" | "fullView") => {
    setPhotos(prev => ({
      ...prev,
      [key]: DEFAULT_PHOTOS[key]
    }));
    localStorage.removeItem(`razor_photo_${key.toLowerCase()}`);
  };

  return (
    <section id="instalaciones" className="py-24 bg-[#0B0B0C] border-t border-zinc-900 relative">
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-zinc-800/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-zinc-400 font-sans text-xs uppercase tracking-[0.2em] font-bold">Nuestro Espacio</span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-3 tracking-tight">
            Nuestras <span className="text-zinc-500 font-light">Instalaciones</span>
          </h2>
          <div className="h-px w-20 bg-zinc-800 mx-auto mt-4 mb-4" />
          <p className="font-sans text-zinc-400 text-sm sm:text-base leading-relaxed">
            Razor Barber Studio no es solo un local de paso; es un santuario diseñado para el confort masculino en Miraflores. Combinamos la estética industrial underground, música curada, luz tenue y sillones hidráulicos ergonómicos con bebidas de cortesía para brindarte una atmósfera verdaderamente exclusiva.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400">
            <Camera className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span>Haz clic en <strong className="text-zinc-200">"Subir foto"</strong> para personalizar tu galería con fotos reales.</span>
          </div>
        </motion.div>

        {/* Gallery Grid Section */}
        <div className="space-y-8">
          
          {/* Top Grid: 3 Smaller Cards for Washing and Stations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* 1. Lavado de cabello */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-xl hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[2/3] w-full bg-zinc-900 overflow-hidden">
                <img
                  src={photos.wash}
                  alt="Zona de lavado de cabello"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay with labels */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/50 to-transparent p-4 flex flex-col justify-end">
                  <span className="text-[10px] uppercase font-sans tracking-widest text-zinc-400 font-bold mb-0.5">ESPACIO #1</span>
                  <h4 className="font-sans font-bold text-white text-base">Lavado de Cabello</h4>
                  <p className="font-sans text-xs text-zinc-400 mt-1">Tratamiento relajante con productos capilares premium bajo vaporera.</p>
                </div>

                {/* Overlying controls for uploading */}
                <div className="absolute top-3 right-3 flex gap-2">
                  <label className="p-2 cursor-pointer rounded-full bg-white hover:bg-zinc-200 text-[#0B0B0C] shadow-lg transition-transform hover:scale-115 flex items-center justify-center">
                    <Upload className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload("wash", e)}
                      className="hidden"
                    />
                  </label>
                  {photos.wash !== DEFAULT_PHOTOS.wash && (
                    <button
                      onClick={() => handleResetPhoto("wash")}
                      className="p-2 rounded-full bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center shadow-lg cursor-pointer"
                      title="Restablecer predeterminado"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* 2. Corte de cabello 1 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -4 }}
              className="group relative bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-xl hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[2/3] w-full bg-zinc-900 overflow-hidden">
                <img
                  src={photos.chair1}
                  alt="Estación de corte de cabello"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay with labels */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/50 to-transparent p-4 flex flex-col justify-end">
                  <span className="text-[10px] uppercase font-sans tracking-widest text-zinc-400 font-bold mb-0.5">ESPACIO #2</span>
                  <h4 className="font-sans font-bold text-white text-base">Estación de Corte Alfa</h4>
                  <p className="font-sans text-xs text-zinc-400 mt-1">Silla ergonómica clásica de piel italiana y espejos con retroiluminación regulada.</p>
                </div>

                {/* Overlying controls for uploading */}
                <div className="absolute top-3 right-3 flex gap-2">
                  <label className="p-2 cursor-pointer rounded-full bg-white hover:bg-zinc-200 text-[#0B0B0C] shadow-lg transition-transform hover:scale-115 flex items-center justify-center">
                    <Upload className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload("chair1", e)}
                      className="hidden"
                    />
                  </label>
                  {photos.chair1 !== DEFAULT_PHOTOS.chair1 && (
                    <button
                      onClick={() => handleResetPhoto("chair1")}
                      className="p-2 rounded-full bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center shadow-lg cursor-pointer"
                      title="Restablecer predeterminado"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* 3. Corte de cabello 2 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -4 }}
              className="group relative bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-xl hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[2/3] w-full bg-zinc-900 overflow-hidden">
                <img
                  src={photos.chair2}
                  alt="Estación de corte de cabello 2"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay with labels */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/50 to-transparent p-4 flex flex-col justify-end">
                  <span className="text-[10px] uppercase font-sans tracking-widest text-zinc-400 font-bold mb-0.5">ESPACIO #3</span>
                  <h4 className="font-sans font-bold text-white text-base">Estación de Corte Beta</h4>
                  <p className="font-sans text-xs text-zinc-400 mt-1">Donde tu imagen cobra forma con toallas aromáticas y navaja libre.</p>
                </div>

                {/* Overlying controls for uploading */}
                <div className="absolute top-3 right-3 flex gap-2">
                  <label className="p-2 cursor-pointer rounded-full bg-white hover:bg-zinc-200 text-[#0B0B0C] shadow-lg transition-transform hover:scale-115 flex items-center justify-center">
                    <Upload className="w-3.5 h-3.5" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload("chair2", e)}
                      className="hidden"
                    />
                  </label>
                  {photos.chair2 !== DEFAULT_PHOTOS.chair2 && (
                    <button
                      onClick={() => handleResetPhoto("chair2")}
                      className="p-2 rounded-full bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center shadow-lg cursor-pointer"
                      title="Restablecer predeterminado"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

          </div>

          {/* Bottom Row: 4. Full View (Spans 100% or beautiful large hero) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="group relative bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-2xl hover:border-zinc-800 transition-all duration-300"
          >
            <div className="relative aspect-[2/3] md:aspect-[5/3] w-full bg-zinc-900 overflow-hidden">
              <img
                src={photos.fullView}
                alt="Vista completa de Razor Barber Studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-101"
              />
              
              {/* Overlay with labels */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 flex flex-col justify-end">
                <span className="text-[10px] uppercase font-sans tracking-widest text-zinc-400 font-bold mb-0.5">ESPACIO DE INSTALACIÓN PRINCIPAL</span>
                <h4 className="font-sans font-bold text-white text-xl sm:text-2xl">Aura de Razor Barber Studio</h4>
                <p className="font-sans text-sm text-zinc-350 mt-1 max-w-2xl">
                  Una vista general que refleja la armonía de la barbería: luces cálidas indirectas combinadas con acentos metálicos modernos, zona de barra de bebidas finas y barbería tradicional.
                </p>
              </div>

              {/* Overlying controls for uploading */}
              <div className="absolute top-4 right-4 flex gap-2">
                <label className="p-2.5 cursor-pointer rounded-full bg-white hover:bg-zinc-200 text-[#0B0B0C] shadow-lg transition-transform hover:scale-115 flex items-center justify-center font-semibold" title="Subir foto de la barbería completa">
                  <Upload className="w-4 h-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload("fullView", e)}
                    className="hidden"
                  />
                </label>
                {photos.fullView !== DEFAULT_PHOTOS.fullView && (
                  <button
                    onClick={() => handleResetPhoto("fullView")}
                    className="p-2.5 rounded-full bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center shadow-lg cursor-pointer"
                    title="Restablecer predeterminado"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
