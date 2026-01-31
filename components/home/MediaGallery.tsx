'use client'

import { motion } from 'framer-motion'
import { Camera, ExternalLink, MapPin } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'

export default function MediaGallery() {
  const googleMapsPhotosUrl = SITE_CONFIG.googleMapsUrl

  return (
    <section className="py-20 bg-shop-dark border-t border-shop-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 tracking-tight">
            VISIT OUR STORE
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Take a look at our store through photos on Google Maps
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-8"
        >
          <div className="bg-shop-card border border-shop-border rounded-cozy p-8 shadow-shop">
            <div className="flex flex-col items-center text-center">
              <div className="bg-shop-amber/20 rounded-full p-4 mb-6 border border-shop-amber/50">
                <Camera size={48} className="text-shop-amber" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white mb-4 tracking-tight">
                View Our Store Photos
              </h3>
              <p className="text-gray-400 mb-6 max-w-md">
                See real photos from customers and visitors on Google Maps. 
                Get a glimpse of our store interior, products, and welcoming atmosphere.
              </p>
              
              {/* Primary Button */}
              <a
                href={googleMapsPhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center px-8 py-4 bg-shop-amber text-shop-dark rounded-cozy font-heading font-semibold hover:bg-shop-amber-light transition-all hover:scale-105 mb-4 shadow-shop-glow"
              >
                <Camera size={20} className="mr-2" />
                View Photos on Google Maps
                <ExternalLink size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Secondary Link */}
              <a
                href={googleMapsPhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-gray-400 hover:text-shop-amber transition-colors text-sm"
              >
                <MapPin size={16} className="mr-1" />
                See location and all photos
              </a>
            </div>
          </div>
        </motion.div>

        {/* Google Maps Embed with Photos View */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-6xl mx-auto"
        >
          <div className="bg-shop-card rounded-cozy border border-shop-border shadow-shop overflow-hidden">
            <div className="relative h-96 md:h-[500px]">
              <iframe
                src={SITE_CONFIG.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
                title="1 Stop Smoke Shop location"
              />
            </div>
            <div className="p-6 bg-shop-charcoal border-t border-shop-border">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-heading font-semibold text-white mb-1">
                    1 Stop Smoke Shop
                  </h4>
                  <p className="text-sm text-gray-400">
                    {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
                  </p>
                </div>
                <a
                  href={googleMapsPhotosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-shop-amber text-shop-dark rounded-cozy font-heading font-semibold hover:bg-shop-amber-light transition-all hover:scale-105 whitespace-nowrap shadow-shop-glow"
                >
                  <Camera size={18} className="mr-2" />
                  View All Photos
                  <ExternalLink size={16} className="ml-2" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-shop-muted text-sm">
            All photos are from Google Maps. Click the button above to see the full gallery!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
