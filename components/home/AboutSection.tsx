'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function AboutSection() {
  return (
    <section className="py-20 bg-shop-charcoal border-y border-shop-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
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
            <p className="text-shop-amber font-heading text-sm tracking-[0.2em] uppercase mb-3">About Us</p>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 tracking-tight">
              Premium Glass, Pipes & Novelties
            </h2>
            <p className="text-lg text-gray-400 mb-4 leading-relaxed">
              Welcome to 1 Stop Smoke Shop in Colorado Springs. We&apos;re your one stop 
              for premium glass, pipes, vape gear, and novelties in a friendly, welcoming 
              atmosphere.
            </p>
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              Our team is passionate about helping you find the right products. We believe 
              in quality, authenticity, and creating a community where everyone feels welcome.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-shop-card border border-shop-border px-6 py-3 rounded-cozy">
                <div className="text-2xl font-heading font-bold text-shop-amber">5+</div>
                <div className="text-sm text-shop-muted">Years Experience</div>
              </div>
              <div className="bg-shop-card border border-shop-border px-6 py-3 rounded-cozy">
                <div className="text-2xl font-heading font-bold text-shop-amber">1000+</div>
                <div className="text-sm text-shop-muted">Happy Customers</div>
              </div>
              <div className="bg-shop-card border border-shop-border px-6 py-3 rounded-cozy">
                <div className="text-2xl font-heading font-bold text-shop-amber">500+</div>
                <div className="text-sm text-shop-muted">Products</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
