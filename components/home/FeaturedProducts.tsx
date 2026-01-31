'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { getFeaturedProducts, type Product } from '@/lib/products'

export default function FeaturedProducts() {
  const { addToCart } = useCart()
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])

  useEffect(() => {
    const products = getFeaturedProducts()
    setFeaturedProducts(products)
  }, [])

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
          <p className="text-shop-amber font-heading text-sm tracking-[0.2em] uppercase mb-2">Shop</p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 tracking-tight">
            FEATURED PRODUCTS
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Handpicked premium glass, vape & accessories
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-shop-card rounded-cozy overflow-hidden border border-shop-border hover:border-shop-amber/50 shadow-shop transition-all group"
            >
              <Link href={`/products/${product.id}`}>
                <div className="relative overflow-hidden aspect-square bg-shop-charcoal">
                  <img
                    src={product.images[0] || ''}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                  />
                  <div className="absolute top-2 right-2 bg-shop-amber text-shop-dark px-3 py-1 rounded-full text-xs font-heading font-semibold">
                    New
                  </div>
                </div>
              </Link>
              <div className="p-5 border-t border-shop-border">
                <h3 className="font-heading font-semibold text-lg text-white mb-2 group-hover:text-shop-amber transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-shop-muted mb-4 line-clamp-2">
                  {product.description || 'Premium quality product'}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xl font-heading font-bold text-shop-amber">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.images[0] || '',
                    })}
                    className="bg-shop-amber text-shop-dark p-2.5 rounded-full hover:bg-shop-amber-light transition-colors shadow-shop hover:scale-110"
                    aria-label={`Add ${product.name} to cart`}
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="inline-block px-8 py-4 bg-shop-amber text-shop-dark rounded-cozy font-heading font-semibold hover:bg-shop-amber-light transition-all hover:scale-105 shadow-shop-glow"
          >
            View All Products
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
