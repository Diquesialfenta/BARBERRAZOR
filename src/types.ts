export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  includes: string[];
  hasAsesoria: boolean;
}

export interface BookingData {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  avatar: string;
}
