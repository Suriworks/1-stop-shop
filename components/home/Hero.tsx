'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-shop-hero">
      {/* Subtle grid / smoke vibe */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-shop-amber font-heading text-sm md:text-base tracking-[0.3em] uppercase mb-4">
            Colorado Springs
          </p>
          <h1 className="text-5xl md:text-8xl font-heading font-bold text-white mb-4 tracking-tight">
            1 STOP
          </h1>
          <h2 className="text-2xl md:text-4xl font-heading font-semibold text-shop-amber mb-6 tracking-wide">
            Smoke Shop
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl mx-auto">
            Premium glass, pipes & novelties. Your one stop for quality and variety.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-shop-amber text-shop-dark rounded-cozy font-heading font-semibold text-lg tracking-wide hover:bg-shop-amber-light transition-all shadow-shop-glow hover:scale-105"
            >
              Shop Products
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-shop-amber text-shop-amber rounded-cozy font-heading font-semibold hover:bg-shop-amber/10 transition-all"
            >
              Visit Us
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-shop-dark to-transparent" />
    </section>
  )
}
