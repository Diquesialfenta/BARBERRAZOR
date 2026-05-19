import React from "react";
import Logo from "./Logo";
import { Phone, MapPin, Mail, Instagram, Facebook, MessageSquare, Scissors, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-[#070708] border-t border-zinc-900/60 pt-16 pb-8 relative overflow-hidden">
      
      {/* Visual glowing separator decoration */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-zinc-900">
          
          {/* Column 1: Razor Logo & Description */}
          <div className="space-y-4 md:col-span-1">
            <Logo className="h-10" />
            <p className="font-sans text-xs text-zinc-500 leading-relaxed mt-4">
              "Donde la imagen se construye con detalle."
              Ofrecemos servicios de alta gama combinados con rituales tradicionales, visajismo avanzado y estilo inconfundible en Miraflores.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-zinc-900 hover:bg-white hover:text-zinc-950 rounded border border-zinc-800 text-zinc-400 transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-zinc-900 hover:bg-white hover:text-zinc-950 rounded border border-zinc-800 text-zinc-400 transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/51950740998"
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-zinc-900 hover:bg-white hover:text-zinc-950 rounded border border-zinc-800 text-zinc-400 transition-all cursor-pointer"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-sans font-extrabold text-[#E4E4E7] text-xs uppercase tracking-widest mb-4">Navegación</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#inicio" onClick={(e) => handleScrollTo(e, "#inicio")} className="hover:text-white text-zinc-400 text-xs font-sans transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" onClick={(e) => handleScrollTo(e, "#servicios")} className="hover:text-white text-zinc-400 text-xs font-sans transition-colors">
                  Servicios y Precios
                </a>
              </li>
              <li>
                <a href="#promociones" onClick={(e) => handleScrollTo(e, "#promociones")} className="hover:text-white text-zinc-400 text-xs font-sans transition-colors">
                  Promociones
                </a>
              </li>
              <li>
                <a href="#instalaciones" onClick={(e) => handleScrollTo(e, "#instalaciones")} className="hover:text-white text-zinc-400 text-xs font-sans transition-colors">
                  Instalaciones
                </a>
              </li>
              <li>
                <a href="#ubicacion" onClick={(e) => handleScrollTo(e, "#ubicacion")} className="hover:text-white text-zinc-400 text-xs font-sans transition-colors">
                  Ubicación & Mapa
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services Short List */}
          <div>
            <h4 className="font-sans font-extrabold text-[#E4E4E7] text-xs uppercase tracking-widest mb-4">Líneas Populares</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-zinc-400 hover:text-white text-xs font-sans cursor-pointer">
                <Scissors className="w-3.5 h-3.5 text-zinc-500" />
                <span>Razor BASIC (Classic Style)</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400 hover:text-white text-xs font-sans cursor-pointer">
                <Scissors className="w-3.5 h-3.5 text-zinc-500" />
                <span>Razor PREMIUM + ASESORÍA</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400 hover:text-white text-xs font-sans cursor-pointer">
                <Scissors className="w-3.5 h-3.5 text-zinc-500" />
                <span>Razor PRESIDENTIAL</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-400 hover:text-white text-xs font-sans cursor-pointer">
                <Scissors className="w-3.5 h-3.5 text-zinc-500" />
                <span>Cuidado Facial / Spa Barbas</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Location Info Summary */}
          <div className="space-y-4">
            <h4 className="font-sans font-extrabold text-[#E4E4E7] text-xs uppercase tracking-widest mb-4">Contacto Directo</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-xs text-zinc-400 font-sans">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                <span>Ernesto diez Canseco 160, Miraflores - Lima</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 font-sans">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                <a href="tel:+51950740998" className="hover:underline hover:text-white">+51 950 740 998</a>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 font-sans">
                <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>info@razorbarberstudio.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Details (Copyright + Design terms) */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-center gap-4 text-[11px] text-zinc-600 font-sans">
          <div className="flex items-center gap-1.5 justify-center">
            <span>&copy; {currentYear} Razor Barber Studio. Todos los derechos reservados.</span>
          </div>

          <p className="flex items-center justify-center gap-1">
            Diseñado con <Heart className="w-3.5 h-3.5 text-zinc-500 fill-zinc-800" /> para <strong className="text-zinc-400">Razor Barber Studio</strong> • Visajismo con Detalle.
          </p>

          <div className="flex items-center gap-1.5 justify-center bg-zinc-950 px-2.5 py-1 rounded border border-zinc-900">
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-500" />
            <span className="text-[10px] text-zinc-400">Sello de Calidad Miraflores Sostenible</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
