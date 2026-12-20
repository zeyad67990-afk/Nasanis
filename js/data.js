/* Company data – edit values here. */
/**
 * Single source of truth for company facts.
 * Edit values here (not in components) — the whole site, WhatsApp links and form pick them up.
 */
const company = {
  name: 'Nasanis AC & Refrigeration',
  nameAr: 'نسانيس للتبريد والتكييف',
  brand: 'NASANIS',

  phone: { display: '+966 50 886 2403', tel: '+966508862403' },
  whatsapp: { display: '+966 50 886 2403', number: '966508862403' },

  address: {
    en: 'Al Madina Al Munawwarah Road, Tuwaiq, Riyadh 14923, Saudi Arabia',
    ar: 'طريق المدينة المنورة، طويق، الرياض 14923، المملكة العربية السعودية',
  },

  // Google Maps *search* link built from the address (opens directions/listing).
  // TODO: replace with the exact Google Business "place" link once confirmed.
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Nasanis AC & Refrigeration, Al Madina Al Munawwarah Road, Tuwaiq, Riyadh 14923'),

  // TODO (before publishing): verify the current rating + review count on the Google Business profile.
  rating: { value: 5.0, count: 204, source: 'Google' },

  // TODO: paste the official "Google reviews" link of the business profile here once verified.
  // Until then the button falls back to a Google Maps search for the business.
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Nasanis AC & Refrigeration Riyadh'),

  hours: [
    { id: 'satThu', open: { en: '7:30 AM', ar: '7:30 ص' }, close: { en: '12:30 AM', ar: '12:30 ص' } },
    { id: 'fri', open: { en: '2:00 PM', ar: '2:00 م' }, close: { en: '12:30 AM', ar: '12:30 ص' } },
  ],

  // Add ONLY confirmed official accounts, e.g. { instagram: 'https://instagram.com/...' }
  social: {},
};

const waLink = (text) =>
  `https://wa.me/${company.whatsapp.number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
