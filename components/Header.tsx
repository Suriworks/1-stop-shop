'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Menu, X, Search, Instagram, Facebook } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { SITE_CONFIG } from '@/lib/site-config'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { cartItems } = useCart()
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 bg-shop-dark/95 backdrop-blur-md border-b border-shop-border shadow-shop">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl md:text-2xl font-heading font-bold text-white tracking-tight">
              1 STOP <span className="text-shop-amber">SMOKE SHOP</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-300 hover:text-shop-amber transition-colors font-medium">
              Home
            </Link>
            <Link href="/products" className="text-gray-300 hover:text-shop-amber transition-colors font-medium">
              Products
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-shop-amber transition-colors font-medium">
              About
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-shop-amber transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            <div className="hidden lg:flex items-center space-x-1">
              <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-shop-amber transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-shop-amber transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
            </div>
            <button className="p-2 text-gray-400 hover:text-shop-amber transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            <Link href="/cart" className="relative p-2 text-gray-400 hover:text-shop-amber transition-colors">
              <ShoppingCart size={20} />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-shop-amber text-shop-dark text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
            <button className="md:hidden p-2 text-gray-400" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-shop-border">
            <div className="flex flex-col space-y-2 pt-2">
              <Link href="/" className="text-gray-300 hover:text-shop-amber py-2" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link href="/products" className="text-gray-300 hover:text-shop-amber py-2" onClick={() => setIsMenuOpen(false)}>Products</Link>
              <Link href="/about" className="text-gray-300 hover:text-shop-amber py-2" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link href="/contact" className="text-gray-300 hover:text-shop-amber py-2" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
