import React, { useState, lazy, Suspense } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { MessageCircle, ArrowUp } from "lucide-react";

const Services = lazy(() => import("./components/Services"));
const PromoBanner = lazy(() => import("./components/PromoBanner"));
const Installations = lazy(() => import("./components/Installations"));
const ContactForm = lazy(() => import("./components/ContactForm"));
const LocationMap = lazy(() => import("./components/LocationMap"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  const [selectedService, setSelectedService] = useState<string>("");

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    
    // Smooth scroll down to contact form
    const formEl = document.getElementById("contacto-form");
    if (formEl) {
      const headerOffset = 85;
      const elementPosition = formEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleBookNowFromPromo = () => {
    // Select the first "+ ASESORÍA" item automatically
    setSelectedService("Razor BASIC + ASESORÍA");
    
    // Scroll down
    const formEl = document.getElementById("contacto-form");
    if (formEl) {
      const headerOffset = 85;
      const elementPosition = formEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-zinc-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white">
      {/* Premium Header/Navigation Bar */}
      <Header />

      {/* Main Sections */}
      <main className="flex-grow">

        {/* Hero Section */}
        <Hero />

        {/* Services & Prices Section */}
        <Suspense fallback={<div className="min-h-screen bg-[#0B0B0C]" />}>
          <Services onSelectService={handleSelectService} />
        </Suspense>

        {/* Promo Exclusive Callout Section */}
        <Suspense fallback={<div className="min-h-screen bg-[#0B0B0C]" />}>
          <PromoBanner onBookNow={handleBookNowFromPromo} />
        </Suspense>

        {/* Custom Installations/Gallery and manual Photo uploads */}
        <Suspense fallback={<div className="min-h-screen bg-[#0B0B0C]" />}>
          <Installations />
        </Suspense>

        {/* Interactive Booking & Communication Form */}
        <Suspense fallback={<div className="min-h-screen bg-[#0B0B0C]" />}>
          <ContactForm selectedServiceName={selectedService} />
        </Suspense>

        {/* Maps and directions Guide */}
        <Suspense fallback={<div className="min-h-screen bg-[#0B0B0C]" />}>
          <LocationMap />
        </Suspense>

      </main>

      {/* Premium Footer */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {/* Floating Interactive Widget Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Back to top if scrolled */}
        <button
          onClick={handleScrollToTop}
          className="p-3 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-full border border-zinc-800/85 hover:border-purple-500/20 shadow-lg cursor-pointer transition-all duration-300 hidden md:flex items-center justify-center"
          title="Subir al inicio"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

        {/* Floating WhatsApp Action Button */}
        <a
          href="https://wa.me/51950740998?text=Hola%20Razor%20Barber%20Studio!%20Me%20gustar%C3%ADa%20solicitar%20m%C3%A1s%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20asesor%C3%ADa."
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 bg-[#25D366] hover:bg-[#20BA5A] text-[#0A0A0B] rounded-full shadow-2xl hover:shadow-[#25D366]/30 transition-all duration-300 transform hover:scale-110 flex items-center justify-center animate-bounce"
          style={{ animationDuration: "5s" }}
          title="Escríbenos por WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-[#0A0A0B]" />
        </a>
      </div>
    </div>
  );
}
