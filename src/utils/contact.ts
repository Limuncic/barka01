import { businessConfig } from '../data/businessConfig';

export type Inquiry = {
  name: string;
  contact: string;
  phone: string;
  email?: string;
  date: string;
  guests: string;
  notes?: string;
};

export const buildInquiryMessage = (data: Inquiry) => {
  return `Booking inquiry\nName: ${data.name}\nPreferred contact: ${data.contact}\nPhone/WhatsApp: ${data.phone}\nEmail: ${data.email || '-'}\nPreferred date: ${data.date}\nGuests: ${data.guests}\nNotes: ${data.notes || '-'}`;
};

export const whatsappLink = (message: string) => `https://wa.me/${businessConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

export const mailtoLink = (message: string) => `mailto:${businessConfig.email}?subject=${encodeURIComponent('Boat tour inquiry')}&body=${encodeURIComponent(message)}`;
