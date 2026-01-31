'use client'

import { motion } from 'framer-motion'
import { Award, Users, Heart, Shield } from 'lucide-react'

const features = [
  { icon: Award, title: 'Premium Quality', description: 'We carefully curate only the highest quality products from trusted brands.' },
  { icon: Users, title: 'Expert Knowledge', description: 'Our friendly team is always ready to help you find the perfect product.' },
  { icon: Heart, title: 'Friendly Service', description: 'We believe in building relationships, not just making sales.' },
  { icon: Shield, title: 'Trusted & Safe', description: 'All products are tested and verified for safety and authenticity.' },
]

export default function WhyChooseUs() {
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
            WHY CHOOSE US
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Experience the difference of shopping at 1 Stop Smoke Shop
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-shop-card rounded-cozy p-6 border border-shop-border hover:border-shop-amber/50 shadow-shop transition-all text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-shop-amber/20 rounded-full mb-4">
                  <Icon size={32} className="text-shop-amber" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-shop-muted text-sm">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
