'use client'

import { motion } from 'framer-motion'
import { Award, Users, Heart, Shield } from 'lucide-react'

export default function AboutPage() {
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
              OUR STORY
            </h1>
            <p className="text-xl text-gray-400">
              Your one stop for premium glass, pipes & novelties in Colorado Springs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-shop-charcoal border-y border-shop-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative h-96 rounded-cozy overflow-hidden border border-shop-border shadow-shop">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
                  alt="1 Stop Smoke Shop Interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-heading font-bold text-white mb-6 tracking-tight">
                Welcome to 1 Stop Smoke Shop
              </h2>
              <p className="text-lg text-gray-400 mb-4 leading-relaxed">
                1 Stop Smoke Shop was born from a passion for quality products 
                and great customer service. We believe shopping for glass, pipes, and 
                vape products should be easy and enjoyable in a welcoming environment.
              </p>
              <p className="text-lg text-gray-400 mb-4 leading-relaxed">
                Since opening our doors in Colorado Springs, we&apos;ve been committed to 
                offering premium glass, pipes, vape gear, and novelties from trusted brands. 
                Our team is knowledgeable, friendly, and ready to help you find what you need.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                We&apos;re more than just a shop – we&apos;re a community. We value each customer 
                and strive to create a space where everyone feels welcome.
              </p>
            </motion.div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-4xl font-heading font-bold text-white text-center mb-12 tracking-tight">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Award, title: 'Quality', description: 'We carefully select only the best products' },
                { icon: Users, title: 'Community', description: 'Building relationships with our customers' },
                { icon: Heart, title: 'Service', description: 'Friendly, knowledgeable, and helpful' },
                { icon: Shield, title: 'Trust', description: 'Authentic products, honest service' },
              ].map((value, index) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-shop-card border border-shop-border rounded-cozy p-6 text-center hover:border-shop-amber/50 transition-colors"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full mb-4">
                      <Icon size={32} className="text-shop-amber" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-400">
                      {value.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-gradient-ocean rounded-cozy-lg p-12 text-center text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-5xl font-bold mb-2">5+</div>
                <div className="text-xl">Years of Experience</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">1000+</div>
                <div className="text-xl">Happy Customers</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">500+</div>
                <div className="text-xl">Premium Products</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
