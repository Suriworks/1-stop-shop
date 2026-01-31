'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone } from 'lucide-react'
import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'

export default function LocationHours() {
  return (
    <section className="py-20 bg-shop-dark border-t border-shop-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Location & Hours Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8 tracking-tight">
              Visit Us Today
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-shop-amber p-3 rounded-cozy flex-shrink-0">
                  <MapPin className="text-shop-dark" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-white mb-2">Location</h3>
                  <p className="text-gray-400">
                    {SITE_CONFIG.address.line1}<br />
                    {SITE_CONFIG.address.line2}
                  </p>
                  <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-shop-amber hover:underline text-sm mt-1 inline-block">
                    Get directions →
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-shop-amber p-3 rounded-cozy flex-shrink-0">
                  <Clock className="text-shop-dark" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-white mb-2">Store Hours</h3>
                  <div className="text-gray-400 space-y-1">
                    <p className="font-semibold text-shop-amber text-lg">{SITE_CONFIG.hours.summary}</p>
                    <p className="text-sm">{SITE_CONFIG.hours.detail} • {SITE_CONFIG.hours.subtext}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-shop-amber p-3 rounded-cozy flex-shrink-0">
                  <Phone className="text-shop-dark" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-white mb-2">Contact</h3>
                  <p className="text-gray-400">
                    <a href={`tel:${SITE_CONFIG.phone.replace(/\D/g, '')}`} className="hover:text-shop-amber transition-colors">
                      {SITE_CONFIG.phone}
                    </a>
                    <br />
                    <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-shop-amber transition-colors">
                      {SITE_CONFIG.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <Link
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 px-8 py-4 bg-shop-amber text-shop-dark rounded-cozy font-heading font-semibold hover:bg-shop-amber-light transition-all hover:scale-105 shadow-shop-glow"
            >
              Get Directions
            </Link>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-96 rounded-cozy overflow-hidden border border-shop-border shadow-shop"
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  )
}
