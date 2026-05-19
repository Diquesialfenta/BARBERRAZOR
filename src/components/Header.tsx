import React, { useState, useEffect } from "react";
import { Menu, X, Calendar, Phone, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Promociones", href: "#promociones" },
    { name: "Instalaciones", href: "#instalaciones" },
    { name: "Ubicación & Contacto", href: "#ubicacion" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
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
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0B0B0C]/90 backdrop-blur-md border-b border-zinc-900 py-3 shadow-lg shadow-black/80"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#inicio" className="flex items-center" onClick={(e) => handleLinkClick(e, "#inicio")}>
              <Logo className="h-14 sm:h-16" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans font-medium text-xs text-zinc-400 hover:text-white transition-all uppercase tracking-widest hover:text-purple-400"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Appointment Call to Action and Contact info */}
            <div className="hidden lg:flex items-center gap-6">
              <a
                href="tel:+51950740998"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm group"
              >
                <Phone className="w-4 h-4 text-zinc-400 group-hover:text-purple-400 transition-colors" />
                <span className="font-sans font-medium">+51 950 740 998</span>
              </a>
              <a
                href="https://wa.me/51950740998?text=Hola%20Razor%20Studio!%20Me%20gustaría%20reservar%20una%20cita%20para%20un%20servicio.%20¿Cuál%20es%20la%20disponibilidad%20próxima?"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-widest text-[#0B0B0C] bg-white hover:bg-zinc-200 transition-all px-5 py-2.5 rounded shadow-lg"
              >
                Reservar Ahora
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="text-zinc-400 hover:text-white focus:outline-none p-2"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[64px] z-45 md:hidden bg-[#0F0F11]/95 backdrop-blur-lg border-b border-zinc-800/90 py-6 px-4"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans font-semibold text-base py-2 text-zinc-400 hover:text-purple-400 transition-colors uppercase tracking-widest border-b border-zinc-800/50"
                >
                  {link.name}
                </a>
              ))}
                <div className="flex flex-col gap-4 pt-4">
                <a
                  href="tel:+51950740998"
                  className="flex items-center gap-3 text-zinc-300 hover:text-white text-sm"
                >
                  <Phone className="w-5 h-5 text-zinc-400" />
                  <span>+51 950 740 998</span>
                </a>
                <div className="flex items-center gap-3 text-zinc-300 text-sm">
                  <MapPin className="w-5 h-5 text-zinc-400 shrink-0" />
                  <span>Ernesto diez Canseco 160 - Miraflores</span>
                </div>
                <a
                  href="https://wa.me/51950740998?text=Hola%20Razor%20Studio!%20Me%20gustaría%20reservar%20una%20cita%20para%20un%20servicio.%20¿Cuál%20es%20la%20disponibilidad%20próxima?"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-white text-[#0B0B0C] font-sans font-bold py-3 px-4 rounded transition-all text-xs uppercase tracking-widest"
                >
                  Reservar Cita
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
