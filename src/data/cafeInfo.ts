/**
 * Single source of truth for all editable café details.
 * Change your location, phone number, email, address, WhatsApp,
 * hours, and social links here and the whole website updates automatically.
 */
export const cafeInfo = {
  // Brand Details
  name: "The Daily Grind",
  tagline: "Artisanal Coffee & Slow Living",
  subheading:
    "Single-origin beans, house-laminated viennoiserie, and an intentional pause in the rhythm of your day.",
  establishedYear: 2021,

  // Location & Physical Address
  location: {
    area: "Jubilee Hills",
    city: "Hyderabad",
    shortLabel: "Jubilee Hills, Hyderabad",
    address:
      "Plot 42, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033",
    description:
      "Located in the serene leafy bylanes of Jubilee Hills with valet parking and dedicated outdoor seating.",
    gps: "17.4360° N, 78.4045° E",
    directionsUrl: "https://maps.google.com/?q=Jubilee+Hills+Hyderabad",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.495080970034!2d78.40456107579169!3d17.436028001397858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb96b42b936d59%3A0x6b77202ee19a27b8!2sRoad%20No.%2036%2C%20Jubilee%20Hills%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1718000000000!5m2!1sen!2sin",
  },

  // Contact Details
  contact: {
    phone: "+91 9289840118",
    phoneDisplay: "+91 9289840118",
    email: "mail@dailygrind.com (example)",
    // Digits only with country code (no +, spaces, or dashes)
    whatsappNumber: "919289840118",
    whatsappPrefilledMessage:
      "Hello The Daily Grind! I'd like to ask about today's roast / reserve a table.",
  },

  // Social Links
  socials: {
    instagram: "https://instagram.com/_gaurav_vermaaa_",
    instagramHandle: "@thedailygrind.cafe",
    facebook: "https://facebook.com/factsnreel",
    googleReview:
      "https://search.google.com/local/writereview?placeid=ChIJW22T-7WWyzsRuCeazz4gd2s",
  },

  // Opening Hours
  hours: [
    {
      days: "Monday – Friday",
      hours: "08:00 AM – 09:30 PM",
      note: "Espresso Bar & Bakery open early",
    },
    {
      days: "Saturday & Sunday",
      hours: "08:30 AM – 10:30 PM",
      note: "Weekend Tasting Flight available",
    },
  ],
};
