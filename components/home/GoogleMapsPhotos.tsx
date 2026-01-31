'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { Camera, ExternalLink, MapPin, Image as ImageIcon, X } from 'lucide-react'

import { SITE_CONFIG } from '@/lib/site-config'

// Google Maps URL – 1 Stop Smoke Shop, Colorado Springs
const GOOGLE_MAPS_URL = SITE_CONFIG.googleMapsUrl

// Google Maps Photos - Add actual photo URLs here
// 
// EASY WAY TO ADD PHOTOS:
// 1. Go to: http://localhost:3000/admin/add-photos (or /admin/add-photos in production)
// 2. Paste photo URLs from Google Maps
// 3. Copy the generated code
// 4. Replace the array below with the copied code
//
// MANUAL WAY:
// 1. Go to Google Maps listing
// 2. Click on a photo to view it full size
// 3. Right-click and "Copy image address" or inspect element to get the URL
// 4. Add URLs to this array
const googleMapsPhotos: Array<{ id: number; src: string; alt: string }> = [
  // Add your Google Maps photo URLs here
  // Example:
  // {
  //   id: 1,
  //   src: 'https://lh5.googleusercontent.com/p/AF1Qip...',
  //   alt: 'Store Interior',
  // },
]

export default function GoogleMapsPhotos() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const hasPhotos = googleMapsPhotos.length > 0
  return (
    <section className="py-20 bg-shop-charcoal border-y border-shop-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 tracking-tight">
            STORE PHOTOS
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Browse photos from Google Maps — see our store through the eyes of our customers
          </p>
        </motion.div>

        {/* Photo Gallery - Only shows if photos are added */}
        {hasPhotos && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto mb-12"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {googleMapsPhotos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative aspect-square rounded-cozy overflow-hidden cursor-pointer group shadow-cozy hover:shadow-cozy-lg transition-all"
                  onClick={() => setSelectedImage(photo.id)}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>

            {/* Lightbox */}
            {selectedImage && (
              <div
                className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                onClick={() => setSelectedImage(null)}
              >
                <button
                  className="absolute top-4 right-4 text-white hover:text-tropical-coral transition-colors z-10"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close"
                >
                  <X size={32} />
                </button>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-5xl max-h-[90vh]"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={googleMapsPhotos.find(img => img.id === selectedImage)?.src || ''}
                    alt={googleMapsPhotos.find(img => img.id === selectedImage)?.alt || ''}
                    className="max-w-full max-h-[90vh] object-contain rounded-cozy"
                  />
                </motion.div>
              </div>
            )}
          </motion.div>
        )}

        {/* Main Photo View Section */}
        <div className="max-w-6xl mx-auto mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Photo Preview/Embed */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-tropical-cream to-tropical-beige rounded-cozy-lg p-8 shadow-cozy-lg"
            >
              <div className="flex flex-col items-center text-center h-full justify-center">
                <div className="bg-white rounded-full p-6 mb-6 shadow-cozy">
                  <ImageIcon size={56} className="text-shop-amber" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">
                  {hasPhotos ? 'View More Photos' : 'View Our Gallery'}
                </h3>
                <p className="text-gray-400 mb-6">
                  See real photos from customers and visitors showing our store interior, 
                  products, and welcoming atmosphere.
                </p>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-shop-amber text-shop-dark rounded-cozy font-heading font-semibold hover:bg-shop-amber-light transition-all hover:scale-105 w-full sm:w-auto shadow-shop-glow"
                >
                  <Camera size={20} className="mr-2" />
                  Open Google Maps Photos
                  <ExternalLink size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>

            {/* Right: Map with Photos Button */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-shop-card rounded-cozy border border-shop-border shadow-shop overflow-hidden"
            >
              <div className="relative h-64 md:h-full min-h-[300px]">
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
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-heading font-semibold text-white mb-1">
                      Our Location
                    </h4>
                    <p className="text-sm text-gray-400">
                      {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
                    </p>
                  </div>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-shop-amber text-shop-dark rounded-cozy text-sm font-heading font-semibold hover:bg-shop-amber-light transition-all"
                  >
                    <MapPin size={16} className="mr-1" />
                    View
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-shop-card rounded-cozy p-6 border border-shop-border hover:border-shop-amber/50 transition-all text-center"
            >
              <Camera size={32} className="mx-auto mb-3 text-shop-amber group-hover:scale-110 transition-transform" />
              <h4 className="font-heading font-semibold text-white mb-2">View Photos</h4>
              <p className="text-sm text-gray-400">Browse all customer photos</p>
            </a>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-shop-card rounded-cozy p-6 border border-shop-border hover:border-shop-amber/50 transition-all text-center"
            >
              <MapPin size={32} className="mx-auto mb-3 text-shop-amber group-hover:scale-110 transition-transform" />
              <h4 className="font-heading font-semibold text-white mb-2">Get Directions</h4>
              <p className="text-sm text-gray-400">Find us on Google Maps</p>
            </a>

            <Link
              href="/review"
              className="group bg-shop-card rounded-cozy p-6 border border-shop-border hover:border-shop-amber/50 transition-all text-center"
            >
              <ImageIcon size={32} className="mx-auto mb-3 text-shop-amber group-hover:scale-110 transition-transform" />
              <h4 className="font-heading font-semibold text-white mb-2">Add Your Photo</h4>
              <p className="text-sm text-gray-400">Share your experience</p>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-shop-muted text-sm">
            All photos are hosted on Google Maps. Click any button above to view the full gallery!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
