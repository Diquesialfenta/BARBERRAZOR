import { ServiceItem } from "../types";

export const SERVICES: ServiceItem[] = [
  {
    id: "basic",
    name: "Razor BASIC",
    price: 60,
    includes: ["Corte de cabello de alta precisión", "Lavado con champú premium", "Styling final con pomadas importadas"],
    hasAsesoria: false
  },
  {
    id: "haircare",
    name: "Razor HAIR CARE",
    price: 100,
    includes: ["Corte de cabello personalizado", "Tratamiento facial hidratante / exfoliante"],
    hasAsesoria: false
  },
  {
    id: "premium",
    name: "Razor PREMIUM",
    price: 100,
    includes: ["Corte de cabello", "Lavado revitalizante", "Ritual de afeitado clásico", "Tratamiento con toallas calientes de vapor"],
    hasAsesoria: false
  },
  {
    id: "presidential",
    name: "Razor PRESIDENTIAL",
    price: 120,
    includes: ["Corte personalizado de autor", "Lavado premium con masaje capilar", "Ritual de afeitado clásica o perfilado de barba", "Toallas calientes aromáticas", "Styling personalizado", "Limpieza facial rejuvenecedora"],
    hasAsesoria: false
  },
  // + ASESORÍA Pack
  {
    id: "basic-asesoria",
    name: "Razor BASIC + ASESORÍA",
    price: 120,
    includes: ["Diagnóstico diagnóstico de visajismo", "Corte de cabello adaptativo", "Lavado capilar profundo", "Styling avanzado", "Asesoría completa de productos ideales para tu cabello"],
    hasAsesoria: true
  },
  {
    id: "haircare-asesoria",
    name: "Razor HAIR CARE + ASESORÍA",
    price: 130,
    includes: ["Diagnóstico de asesoría personalizada de morfología facial", "Corte de cabello adaptativo según facciones", "Servicio facial hidratante profundo"],
    hasAsesoria: true
  },
  {
    id: "premium-asesoria",
    name: "Razor PREMIUM + ASESORÍA",
    price: 130,
    includes: ["Diagnóstico de asesoría de perfil de barba & cabello", "Corte de cabello adaptado a tu estilo de vida", "Lavado capilar y acondicionamiento", "Ritual de afeitado de alta escuela", "Styling de alta gama", "Toallas calientes con aceites esenciales"],
    hasAsesoria: true
  },
  {
    id: "presidential-asesoria",
    name: "Razor PRESIDENTIAL + ASESORÍA",
    price: 150,
    includes: ["Diagnóstico de asesoría integral de imagen (visajismo y estilo)", "Corte de autor con diseño exclusivo", "Lavado capilar reparador con masaje relajante", "Ritual de afeitado completo o spa de barba barbero", "Styling signature personalizado"],
    hasAsesoria: true
  }
];

export const BARBERS = [
  { id: "ernesto", name: "Ernesto Diez", role: "Master Barber & Founder", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300" },
  { id: "alejandro", name: "Alejandro Barber", role: "Senior Stylist (Hair Specialist)", avatar: "https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&q=80&w=300&h=300" },
  { id: "gonzalo", name: "Gonzalo Barber", role: "Beard Specialist & Visor", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300" }
];
