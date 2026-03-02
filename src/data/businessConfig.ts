export type ThemeOption = 'mediterranean' | 'ocean';

export const businessConfig = {
  businessName: 'Adriatic Calm Private Tours',
  departure: 'Marina Vrsar, Croatia',
  maxGuests: 10,
  operatingSeason: 'May - October (editable)',
  operatingHours: '08:00 - 21:00 (editable)',
  whatsappNumber: '+38599111222',
  phone: '+38598123456',
  email: 'hello@adriaticcalm.example',
  meetingPoint: 'Marina Vrsar, main pontoon (editable)',
  responseTimeHours: 2,
  urgencyNote: 'Summer dates fill fast — request early.',
  noPaymentNote: 'No payment required to request. We confirm details first.',
  typicalFullDay: '09:00 - 19:00 (flexible)',
  fuelPolicy: 'Fuel policy editable: route-based estimate confirmed before departure.',
  cancellationPolicy: 'Editable: free reschedule with weather issues, cancellation terms to be confirmed.',
  mapEmbedUrl: 'https://maps.google.com/?q=Marina+Vrsar',
  theme: 'mediterranean' as ThemeOption,
  inclusions: ['Skipper/guide', 'Complimentary drinks', 'Light snack (refreshing salad)', 'Snorkeling masks', 'Safety equipment'],
  notIncluded: ['Lunch at restaurants', 'Personal expenses', 'Tips (optional)', 'Fuel (based on chosen route)'],
  tours: [
    {
      id: 'full-day',
      duration: '09:00 - 19:00 (flexible)',
      idealFor: 'Couples, families, groups of friends',
      startingPrice: 'from €850',
      addOns: ['Extended sunset return', 'Celebration setup'],
    },
    {
      id: 'half-day',
      duration: '5 hours (editable)',
      idealFor: 'Families with kids, short escapes',
      startingPrice: 'from €540',
      addOns: ['Extra swim stop', 'Town coffee break'],
    },
    {
      id: 'sunset',
      duration: '2.5 hours (editable)',
      idealFor: 'Couples, proposals, photo sessions',
      startingPrice: 'from €320',
      addOns: ['Sparkling toast', 'Professional photo add-on'],
    },
  ],
  timeline: [
    ['09:00', 'Meet at Marina Vrsar + safety briefing'],
    ['09:30', 'Scenic cruise + first swim stop'],
    ['11:30', 'Snorkeling bay'],
    ['13:00', 'Town stop for lunch (restaurant, guest-paid)'],
    ['15:00', 'Hidden cove swim + chill time'],
    ['17:30', 'Slow cruise back, photos, sunset optional'],
    ['19:00', 'Return to Marina Vrsar'],
  ],
};

export const themePalette = {
  mediterranean: {
    bg: '#FAF7F2',
    text: '#0B1F3B',
    accent: '#1D74B7',
    support: '#D8C3A5',
  },
  ocean: {
    bg: '#FFFFFF',
    text: '#111827',
    accent: '#0EA5A4',
    support: '#38BDF8',
  },
};
