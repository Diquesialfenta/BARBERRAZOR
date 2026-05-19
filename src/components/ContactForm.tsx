import React, { useState, useEffect } from "react";
import { SERVICES, BARBERS } from "../data/services";
import { BookingData } from "../types";
import { Calendar, Phone, Clock, User, CheckCircle2, Ticket, Copy, Check, MessageSquare, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";

interface ContactFormProps {
  selectedServiceName: string;
}

export default function ContactForm({ selectedServiceName }: ContactFormProps) {
  // Setup forms
  const [formType, setFormType] = useState<"booking" | "message">("booking");
  
  // States of Reservation
  const [booking, setBooking] = useState<BookingData>({
    name: "",
    phone: "",
    email: "",
    serviceId: SERVICES[0].name,
    date: "",
    time: "",
    notes: ""
  });

  // Simple Message Form State
  const [messageForm, setMessageForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "Consulta de Horarios",
    message: ""
  });

  const [favBarber, setFavBarber] = useState("ernesto");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<{
    id: string;
    data: BookingData;
    barber: string;
    price: number;
    hasAsesoria: boolean;
  } | null>(null);

  const [copied, setCopied] = useState(false);
  const [pastBookings, setPastBookings] = useState<any[]>([]);

  // Update chosen service when coming from Services card trigger
  useEffect(() => {
    if (selectedServiceName) {
      setBooking((prev) => ({
        ...prev,
        serviceId: selectedServiceName
      }));
      // Auto scroll directly to the form
      const formEl = document.getElementById("contacto-form");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [selectedServiceName]);

  // Load bookings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("razor_barber_bookings");
    if (saved) {
      try {
        setPastBookings(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleBookingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBooking(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setMessageForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!booking.name || !booking.phone || !booking.date || !booking.time) {
      alert("Por favor completa los campos principales (Nombre, Teléfono, Fecha y Hora).");
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury submission
    setTimeout(() => {
      const chosenService = SERVICES.find(s => s.name === booking.serviceId) || SERVICES[0];
      const chosenBarber = BARBERS.find(b => b.id === favBarber) || BARBERS[0];
      const trackingCode = `RZR-${Math.floor(1000 + Math.random() * 9000)}`;

      const newBooking = {
        id: trackingCode,
        data: { ...booking },
        barber: chosenBarber.name,
        price: chosenService.price,
        hasAsesoria: chosenService.hasAsesoria,
        createdAt: new Date().toLocaleDateString()
      };

      // Set booking result
      setBookingResult(newBooking);

      // Save to history list
      const updatedHistory = [newBooking, ...pastBookings];
      setPastBookings(updatedHistory);
      localStorage.setItem("razor_barber_bookings", JSON.stringify(updatedHistory));

      setIsSubmitting(false);
    }, 1500);
  };

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageForm.name || !messageForm.phone || !messageForm.message) {
      alert("Por favor completa los campos obligatorios para enviar tu mensaje.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      alert(`¡Muchas gracias ${messageForm.name}! Tu mensaje ha sido enviado con éxito. Te responderemos vía WhatsApp en breve.`);
      setMessageForm({
        name: "",
        phone: "",
        email: "",
        subject: "Consulta de Horarios",
        message: ""
      });
      setIsSubmitting(false);
    }, 1200);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contacto-form" className="py-24 bg-[#070708] border-t border-zinc-900 relative">
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-zinc-800/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header with Logo */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex justify-center mb-8">
            <Logo className="h-28 sm:h-32" glow={false} />
          </div>
          <span className="text-zinc-400 font-sans text-xs uppercase tracking-[0.2em] font-bold">Reserva & Comentarios</span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-white mt-3 tracking-tight">
            Contacto <span className="text-zinc-500 font-light">& Citas</span>
          </h2>
          <div className="h-px w-20 bg-zinc-850 mx-auto mt-4 mb-4" />
          <p className="font-sans text-zinc-400 text-xs sm:text-sm md:text-base leading-relaxed px-2 sm:px-0">
            Reserva tu turno en línea al instante y recibe tu ticket digital de confirmación, o envíanos un mensaje directo para resolver cualquier consulta que tengas sobre nuestros estilismos.
          </p>
        </div>

        {/* Outer Box */}
        <div className="max-w-4xl mx-auto bg-zinc-950 border border-zinc-900 rounded-2xl p-4 sm:p-6 md:p-10 shadow-2xl relative">
          
          {/* Tabs switch (Booking form vs simple contact message) */}
          <div className="flex justify-center mb-6 sm:mb-8 border-b border-zinc-900 pb-4 sm:pb-6">
            <div className="grid grid-cols-2 gap-2 sm:gap-4 w-full max-w-md">
              <button
                type="button"
                onClick={() => {
                  setFormType("booking");
                  setBookingResult(null);
                }}
                className={`py-2.5 sm:py-3 px-2 sm:px-4 rounded font-sans font-bold text-[10px] sm:text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 ${
                  formType === "booking"
                    ? "bg-white text-zinc-950"
                    : "bg-transparent text-zinc-500 hover:text-zinc-300 border border-transparent"
                }`}
              >
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Agendar Turno Online</span>
                <span className="sm:hidden">Agendar</span>
              </button>

              <button
                type="button"
                onClick={() => setFormType("message")}
                className={`py-2.5 sm:py-3 px-2 sm:px-4 rounded font-sans font-bold text-[10px] sm:text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 ${
                  formType === "message"
                    ? "bg-white text-zinc-950"
                    : "bg-transparent text-zinc-500 hover:text-zinc-300 border border-transparent"
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Mensaje de Consulta</span>
                <span className="sm:hidden">Mensaje</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {formType === "booking" ? (
              // Booking Flow
              !bookingResult ? (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  onSubmit={handleBookingSubmit}
                  className="space-y-4 sm:space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {/* Professional Name */}
                    <div className="space-y-2">
                      <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Nombre Completo *</label>
                      <div className="relative">
                        <User className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-zinc-500" />
                        <input
                          type="text"
                          required
                          name="name"
                          value={booking.name}
                          onChange={handleBookingChange}
                          placeholder="p. ej. Ernesto Diez"
                          className="w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 placeholder-zinc-650 text-xs sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Phone Number with custom code info */}
                    <div className="space-y-2">
                      <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Número de Celular *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-zinc-500" />
                        <input
                          type="tel"
                          required
                          name="phone"
                          value={booking.phone}
                          onChange={handleBookingChange}
                          placeholder="p. ej. +51 950 740 998"
                          className="w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 placeholder-zinc-650 text-xs sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {/* Target Service Selection */}
                    <div className="space-y-2">
                       <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Selecciona tu Servicio</label>
                      <select
                        name="serviceId"
                        value={booking.serviceId}
                        onChange={handleBookingChange}
                        className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 text-xs sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name} — S/ {s.price.toFixed(2)} {s.hasAsesoria ? "(Asesoría incluida)" : ""}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Barber selection */}
                    <div className="space-y-2">
                      <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Estilista de Preferencia</label>
                      <div className="grid grid-cols-3 gap-2">
                        {BARBERS.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setFavBarber(b.id)}
                            className={`p-2 rounded border text-center transition-all duration-300 ${
                              favBarber === b.id
                                ? "bg-zinc-900 border-zinc-700 text-white"
                                : "bg-zinc-900 border-zinc-900 text-zinc-500 hover:border-zinc-850"
                            }`}
                          >
                            <p className="font-sans font-bold text-xs truncate">{b.name.split(" ")[0]}</p>
                            <p className="text-[9px] text-zinc-500 truncate mt-0.5">{b.id === "ernesto" ? "Founder" : "Senior"}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {/* Date */}
                    <div className="space-y-2">
                      <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Fecha de Reserva *</label>
                      <div className="relative">
                        <Calendar className="absolute left-2 sm:left-3.5 top-1/2 -translate-y-1/2 w-2.5 sm:w-4 h-2.5 sm:h-4 text-zinc-500 pointer-events-none" />
                        <input
                          type="date"
                          required
                          name="date"
                          value={booking.date}
                          onChange={handleBookingChange}
                          className="w-full pl-6 sm:pl-11 pr-2 sm:pr-4 py-1 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 text-[10px] sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                        />
                      </div>
                    </div>

                    {/* Time Slot Selector */}
                    <div className="space-y-2">
                      <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Hora de Turno *</label>
                      <div className="relative">
                        <Clock className="absolute left-2 sm:left-3.5 top-1/2 -translate-y-1/2 w-2.5 sm:w-4 h-2.5 sm:h-4 text-zinc-500 pointer-events-none" />
                        <select
                          required
                          name="time"
                          value={booking.time}
                          onChange={handleBookingChange}
                          className="w-full pl-6 sm:pl-11 pr-2 sm:pr-4 py-1 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 text-[10px] sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                        >
                          <option value="">Seleccionar Hora</option>
                          <option value="09:00">09:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="13:00">01:00 PM (Almuerzo)</option>
                          <option value="14:00">02:00 PM</option>
                          <option value="15:00">03:00 PM</option>
                          <option value="16:00">04:00 PM</option>
                          <option value="17:00">05:00 PM</option>
                          <option value="18:00">06:00 PM</option>
                          <option value="19:00">07:00 PM</option>
                          <option value="20:00">08:00 PM</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Optional Notes */}
                  <div className="space-y-2">
                    <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Notas o Pedidos Especiales</label>
                    <textarea
                      name="notes"
                      rows={3}
                      value={booking.notes}
                      onChange={handleBookingChange}
                      placeholder="Indica si tienes cicatrices, afecciones en cuero cabelludo o preferencias particulares..."
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 placeholder-zinc-650 text-xs sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                    />
                  </div>

                  {/* Submission and loading state */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 sm:py-4 bg-white hover:bg-zinc-200 text-[#0B0B0C] font-sans font-bold uppercase tracking-widest text-[10px] sm:text-xs rounded shadow-lg transition-all duration-300 disabled:opacity-55 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Procesando Reserva Secreta...
                      </>
                    ) : (
                      "Confirmar Reserva de Cita"
                    )}
                  </button>
                </motion.form>
              ) : (
                // Success Interactive Ticket
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-4 sm:space-y-6 text-center py-4 sm:py-6"
                >
                  <div className="inline-flex items-center justify-center p-2 sm:p-3 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-full mb-2 sm:mb-4">
                    <CheckCircle2 className="w-8 sm:w-12 h-8 sm:h-12" />
                  </div>

                  <h3 className="text-lg sm:text-2xl font-display font-extrabold text-white">¡Tu Cita ha sido Agendada!</h3>
                  <p className="font-sans text-[10px] sm:text-xs text-zinc-400 max-w-md mx-auto px-2 sm:px-0">
                    Hemos registrado tu reserva para Razor Barber Studio. Te enviaremos un WhatsApp de recordatorio 2 horas antes de tu turno.
                  </p>

                  {/* Ticket Card rendering */}
                  <div className="max-w-md mx-auto bg-[#0F0F11] border border-zinc-900 rounded-lg sm:rounded-xl relative overflow-hidden text-left shadow-2xl mx-2 sm:mx-0">
                    {/* Punch hole styling */}
                    <div className="absolute top-1/2 -left-2 sm:-left-3 -translate-y-1/2 w-5 sm:w-6 h-5 sm:h-6 bg-zinc-950 rounded-full border border-zinc-900" />
                    <div className="absolute top-1/2 -right-2 sm:-right-3 -translate-y-1/2 w-5 sm:w-6 h-5 sm:h-6 bg-zinc-950 rounded-full border border-zinc-900" />

                    {/* Top Stripe */}
                    <div className="bg-zinc-800 h-1" />

                    <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                      <div className="flex justify-between items-center border-b border-zinc-900 pb-2 sm:pb-3 gap-2">
                        <span className="font-sans text-[8px] sm:text-[10px] uppercase font-bold text-zinc-400 tracking-widest">RAZOR TICKET</span>
                        <div className="flex items-center gap-1 sm:gap-2 min-w-0">
                          <span className="font-mono text-[8px] sm:text-xs font-semibold text-zinc-300 truncate">{bookingResult.id}</span>
                          <button
                            onClick={() => handleCopyCode(bookingResult.id)}
                            className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
                            title="Copiar código"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2 sm:space-y-3">
                        <div>
                          <p className="font-sans text-[8px] sm:text-[9px] uppercase text-zinc-500">Cliente</p>
                          <p className="font-sans font-bold text-zinc-200 text-xs sm:text-sm mt-0.5 truncate">{bookingResult.data.name}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:gap-4">
                          <div>
                            <p className="font-sans text-[8px] sm:text-[9px] uppercase text-zinc-500">Fecha</p>
                            <p className="font-sans font-medium text-zinc-300 text-[10px] sm:text-xs mt-0.5">{bookingResult.data.date}</p>
                          </div>
                          <div>
                            <p className="font-sans text-[8px] sm:text-[9px] uppercase text-zinc-500">Hora</p>
                            <p className="font-sans font-medium text-zinc-300 text-[10px] sm:text-xs mt-0.5">{bookingResult.data.time}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:gap-4">
                          <div className="min-w-0">
                            <p className="font-sans text-[8px] sm:text-[9px] uppercase text-zinc-500">Servicio</p>
                            <p className="font-sans font-medium text-white text-[10px] sm:text-xs mt-0.5 truncate">{bookingResult.data.serviceId}</p>
                          </div>
                          <div className="min-w-0">
                            <p className="font-sans text-[8px] sm:text-[9px] uppercase text-zinc-500">Estilista</p>
                            <p className="font-sans font-medium text-zinc-300 text-[10px] sm:text-xs mt-0.5 truncate">{bookingResult.barber}</p>
                          </div>
                        </div>

                        <div className="border-t border-zinc-900/80 pt-2 sm:pt-3 flex justify-between items-center gap-2">
                          <div className="min-w-0">
                            <p className="font-sans text-[8px] sm:text-[9px] uppercase text-zinc-500">Total</p>
                            {bookingResult.hasAsesoria && (
                              <p className="font-sans text-[7px] sm:text-[8px] text-[#A1A1AA] font-semibold">* Próxima: S/ 60</p>
                            )}
                          </div>
                          <p className="font-sans font-extrabold text-[#E4E4E7] text-sm sm:text-base">S/ {bookingResult.price.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                    <button
                      onClick={() => setBookingResult(null)}
                      className="px-4 sm:px-6 py-2 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 font-sans text-[10px] sm:text-xs uppercase tracking-widest rounded transition-colors cursor-pointer"
                    >
                      Agendar Otra Cita
                    </button>
                    <a
                      href={`https://wa.me/51950740998?text=Hola%20Razor%20Studio!%20Acabo%20de%20reservar%20mi%20cita%20con%20código%20${bookingResult.id}%20para%20el%20servicio%20${encodeURIComponent(bookingResult.data.serviceId)}.%20Mi%20nombre%20es%20${encodeURIComponent(bookingResult.data.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 sm:px-6 py-2 bg-[#25D366] hover:bg-[#20BA5A] text-[#0B0B0C] font-semibold font-sans text-[10px] sm:text-xs uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-1.5 shadow-md"
                    >
                      Enviar WhatsApp
                    </a>
                  </div>
                </motion.div>
              )
            ) : (
              // Simple message form
              <motion.form
                key="message"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                onSubmit={handleMessageSubmit}
                className="space-y-4 sm:space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Tu Nombre *</label>
                    <div className="relative">
                      <User className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-zinc-500" />
                      <input
                        type="text"
                        required
                        name="name"
                        value={messageForm.name}
                        onChange={handleMessageChange}
                        placeholder="Ingresa tu nombre completo"
                        className="w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 placeholder-zinc-650 text-xs sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Tu celular *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-3.5 sm:w-4 h-3.5 sm:h-4 text-zinc-500" />
                      <input
                        type="tel"
                        required
                        name="phone"
                        value={messageForm.phone}
                        onChange={handleMessageChange}
                        placeholder="p. ej. +51 950 740 998"
                        className="w-full pl-9 sm:pl-11 pr-3 sm:pr-4 py-2 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 placeholder-zinc-650 text-xs sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Asunto</label>
                  <select
                    name="subject"
                    value={messageForm.subject}
                    onChange={handleMessageChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 text-xs sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                  >
                    <option value="Consulta de Horarios">Consulta de Horarios</option>
                    <option value="Servicios a Domicilio">Servicios Especiales / Domicilio</option>
                    <option value="Cotización para Eventos">Bodas o Eventos de Gala</option>
                    <option value="Reclamo o Felicitaciones">Comentarios o Feedback</option>
                    <option value="Trabajo / Integrarse al Staff">Postulación a Barbero</option>
                  </select>
                </div>

                {/* Message Body */}
                <div className="space-y-2">
                  <label className="block text-zinc-400 font-sans font-medium text-[10px] sm:text-xs uppercase tracking-wider">Tu Mensaje *</label>
                  <textarea
                    required
                    rows={4}
                    name="message"
                    value={messageForm.message}
                    onChange={handleMessageChange}
                    placeholder="Escribe tu consulta detalladamente..."
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-zinc-900 border border-zinc-850 text-zinc-100 placeholder-zinc-650 text-xs sm:text-sm rounded focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-colors font-sans"
                  />
                </div>

                {/* Submission CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 sm:py-4 bg-white hover:bg-zinc-200 text-[#0B0B0C] border border-transparent font-sans font-bold uppercase tracking-widest text-[10px] sm:text-xs rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Enviando Mensaje...
                    </>
                  ) : (
                    "Enviar Mensaje Directo"
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Past Bookings Summary History Accordion */}
          {pastBookings.length > 0 && (
            <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-zinc-900/80">
              <h4 className="font-sans font-bold text-[10px] sm:text-xs uppercase text-zinc-400 tracking-widest mb-4 flex items-center gap-2">
                <Ticket className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="truncate">Tu Historial de Reservas ({pastBookings.length})</span>
              </h4>
              <div className="max-h-56 overflow-y-auto space-y-2 sm:space-y-3 pr-2">
                {pastBookings.map((b, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-2.5 sm:p-3 bg-[#0C0C0D] border border-zinc-900 rounded-lg text-[10px] sm:text-xs">
                    <div className="min-w-0">
                      <span className="font-mono text-[9px] sm:text-xs text-zinc-300 font-bold block truncate">{b.id}</span>
                      <p className="font-sans font-medium text-zinc-300 mt-0.5 truncate text-[10px]">{b.data.serviceId} con {b.barber}</p>
                    </div>
                    <div className="sm:text-right flex flex-col sm:flex-col items-start sm:items-end gap-1">
                      <p className="font-sans text-zinc-400 text-[10px] truncate">{b.data.date} — {b.data.time}</p>
                      <button
                        onClick={() => {
                          const conf = window.confirm("¿Seguro que deseas cancelar esta reserva?");
                          if (conf) {
                            const newHist = pastBookings.filter(item => item.id !== b.id);
                            setPastBookings(newHist);
                            localStorage.setItem("razor_barber_bookings", JSON.stringify(newHist));
                          }
                        }}
                        className="text-[9px] sm:text-[10px] text-red-400 hover:underline focus:outline-none cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
