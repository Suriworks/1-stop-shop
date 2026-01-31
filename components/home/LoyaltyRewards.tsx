'use client'

import { motion } from 'framer-motion'
import { Gift, Star, Award, Sparkles } from 'lucide-react'

export default function LoyaltyRewards() {
  return (
    <section className="py-20 bg-gradient-ocean">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Loyalty Rewards Program
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Earn points with every purchase and unlock exclusive rewards!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Star,
              title: 'Earn Points',
              description: 'Get points for every dollar you spend. The more you shop, the more you earn!',
              color: 'text-tropical-orange',
            },
            {
              icon: Gift,
              title: 'Redeem Rewards',
              description: 'Use your points to get discounts, free products, and exclusive deals.',
              color: 'text-tropical-coral',
            },
            {
              icon: Award,
              title: 'VIP Benefits',
              description: 'Unlock special perks, early access to new products, and member-only events.',
              color: 'text-tropical-teal',
            },
          ].map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-cozy p-6 shadow-cozy-lg text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-tropical-cream rounded-full mb-4">
                  <Icon size={32} className={benefit.color} />
                </div>
                <h3 className="font-heading font-semibold text-xl text-tropical-charcoal mb-3">
                  {benefit.title}
                </h3>
                <p className="text-tropical-charcoal/70">
                  {benefit.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white/10 backdrop-blur-sm rounded-cozy-lg p-8 text-center text-white border border-white/20"
        >
          <Sparkles size={48} className="mx-auto mb-4 text-tropical-peach" />
          <h3 className="text-2xl font-heading font-bold mb-4">
            Join Our Rewards Program Today!
          </h3>
          <p className="text-lg mb-6 text-white/90">
            Sign up in-store or online to start earning rewards immediately. 
            Every purchase brings you closer to amazing benefits!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-tropical-coral rounded-cozy font-semibold hover:bg-tropical-cream transition-all shadow-cozy-lg hover:scale-105"
            >
              Learn More
            </a>
            <a
              href="tel:+12102489916"
              className="inline-block px-8 py-4 bg-transparent border-2 border-white text-white rounded-cozy font-semibold hover:bg-white/10 transition-all"
            >
              Call to Sign Up
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
