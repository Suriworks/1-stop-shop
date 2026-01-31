'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingCart, Star } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/lib/products'

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="bg-shop-card rounded-cozy overflow-hidden border border-shop-border hover:border-shop-amber/50 shadow-shop transition-all group"
    >
      <Link href={`/products/${product.id}`}>
        <div className="relative overflow-hidden aspect-square bg-shop-charcoal">
          <img
            src={product.images[0] || ''}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-shop-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>
      <div className="p-5 border-t border-shop-border">
        {product.brand && (
          <p className="text-xs text-shop-amber mb-1 uppercase tracking-widest font-medium">
            {product.brand}
          </p>
        )}
        <Link href={`/products/${product.id}`}>
          <h3 className="font-heading font-semibold text-lg text-white mb-2 hover:text-shop-amber transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        {product.rating && (
          <div className="flex items-center space-x-1 mb-3">
            <Star size={14} className="fill-shop-amber text-shop-amber" />
            <span className="text-sm text-shop-muted">{product.rating}</span>
          </div>
        )}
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
  )
}
