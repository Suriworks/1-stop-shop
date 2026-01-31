'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from 'lucide-react'
import { sendContactEmail } from '@/lib/email'
import { SITE_CONFIG } from '@/lib/site-config'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const result = await sendContactEmail(formData)
      
      if (result.success) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', phone: '', message: '' })
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        setError(result.error || 'Failed to send message. Please try again.')
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again later.')
      console.error('Contact form error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-shop-dark">
      {/* Hero Section */}
      <section className="bg-shop-charcoal border-b border-shop-border py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6 tracking-tight">
              GET IN TOUCH
            </h1>
            <p className="text-xl text-gray-400">
              We&apos;d love to hear from you. Visit us or send us a message!
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-shop-card rounded-cozy p-8 border border-shop-border shadow-shop">
                <h2 className="text-3xl font-heading font-bold text-white mb-6 tracking-tight">
                  Send us a Message
                </h2>
                {isSubmitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-cozy p-4 text-green-800">
                    Thank you! Your message has been sent to {SITE_CONFIG.email}. We&apos;ll get back to you soon.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-cozy p-4 text-red-800">
                        {error}
                      </div>
                    )}
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-shop-charcoal border border-shop-border rounded-cozy text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-shop-amber focus:border-shop-amber"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-shop-charcoal border border-shop-border rounded-cozy text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-shop-amber focus:border-shop-amber"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-shop-charcoal border border-shop-border rounded-cozy text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-shop-amber focus:border-shop-amber"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-shop-charcoal border border-shop-border rounded-cozy text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-shop-amber focus:border-shop-amber resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-shop-amber text-shop-dark rounded-cozy font-heading font-semibold hover:bg-shop-amber-light transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="bg-shop-card rounded-cozy p-8 border border-shop-border shadow-shop">
                <h2 className="text-3xl font-heading font-bold text-white mb-6 tracking-tight">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-shop-amber p-3 rounded-cozy flex-shrink-0">
                      <MapPin className="text-shop-dark" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-white mb-1">Address</h3>
                      <p className="text-gray-400">
                        {SITE_CONFIG.address.line1}<br />
                        {SITE_CONFIG.address.line2}
                      </p>
                      <a href={SITE_CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-shop-amber hover:underline text-sm mt-1 inline-block">
                        Get directions on Google Maps →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-shop-amber p-3 rounded-cozy flex-shrink-0">
                      <Phone className="text-shop-dark" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-white mb-1">Phone</h3>
                      <a href={`tel:${SITE_CONFIG.phone.replace(/\D/g, '')}`} className="text-gray-400 hover:text-shop-amber transition-colors">
                        {SITE_CONFIG.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-shop-amber p-3 rounded-cozy flex-shrink-0">
                      <Mail className="text-shop-dark" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-white mb-1">Email</h3>
                      <a href={`mailto:${SITE_CONFIG.email}`} className="text-gray-400 hover:text-shop-amber transition-colors">
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-shop-amber p-3 rounded-cozy flex-shrink-0">
                      <Clock className="text-shop-dark" size={24} />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-white mb-1">Store Hours</h3>
                      <div className="text-gray-400 space-y-1">
                        <p className="font-semibold text-shop-amber text-lg">{SITE_CONFIG.hours.summary}</p>
                        <p className="text-sm">{SITE_CONFIG.hours.detail} • {SITE_CONFIG.hours.subtext}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-shop-card rounded-cozy p-8 border border-shop-border shadow-shop">
                <h3 className="font-heading font-semibold text-xl text-white mb-4 tracking-tight">
                  Find Us
                </h3>
                <div className="relative h-64 rounded-cozy overflow-hidden">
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
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
