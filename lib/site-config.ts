/**
 * 1 Stop Smoke Shop – Colorado Springs
 */

export const SITE_CONFIG = {
  businessName: '1 Stop Smoke Shop',
  tagline: 'Premium Glass, Pipes & Novelties',
  location: 'Colorado Springs, CO',

  // Contact
  email: 'contact@shopat1stop.com',
  phone: '(719) 439-9582',
  address: {
    line1: '1619 Lashelle Way',
    line2: 'Colorado Springs, CO 80906',
    full: '1619 Lashelle Way, Colorado Springs, CO 80906',
  },

  // Hours – 7 days a week, 10 AM to 12 AM (midnight)
  hours: {
    summary: 'Open 7 days a week',
    detail: '10 AM – 12 AM',
    subtext: 'Mon–Sun',
  },

  // Social
  instagram: 'https://www.instagram.com/1_stop_shop_colorado_springs/',
  facebook: 'https://www.facebook.com/profile.php?id=61581687676459',

  // Google Maps – 1619 Lashelle Way, Colorado Springs, CO 80906
  googleMapsUrl:
    'https://www.google.com/maps/search/1619+Lashelle+Way,+Colorado+Springs,+CO+80906',
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3103.5!2d-104.804!3d38.795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s1619+Lashelle+Way%2C+Colorado+Springs%2C+CO+80906!5e0!3m2!1sen!2sus!4v1706592000000',
} as const
