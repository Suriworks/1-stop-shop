import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'

export default function Footer() {
  return (
    <footer className="bg-shop-charcoal border-t border-shop-border text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
<h3 className="text-xl font-heading font-bold mb-4 text-white tracking-tight">
            1 STOP <span className="text-shop-amber">SMOKE SHOP</span>
          </h3>
            <p className="text-gray-400 text-sm mb-4">
              Premium glass, pipes, vape & novelties in Colorado Springs. Quality products, friendly service.
            </p>
            <div className="flex items-center space-x-3">
              <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-shop-amber transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href={SITE_CONFIG.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-shop-amber transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-shop-amber transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-shop-amber transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-shop-amber transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-shop-amber transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span>{SITE_CONFIG.address.full}</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone size={18} className="mt-0.5 flex-shrink-0" />
                <a href={`tel:${SITE_CONFIG.phone.replace(/\D/g, '')}`} className="hover:text-shop-amber transition-colors">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Mail size={18} className="mt-0.5 flex-shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-shop-amber transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-white">Store Hours</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <Clock size={18} className="text-shop-amber flex-shrink-0" />
                <div>
                  <p className="font-semibold text-shop-amber">{SITE_CONFIG.hours.summary}</p>
                  <p className="text-xs mt-1">{SITE_CONFIG.hours.detail} • {SITE_CONFIG.hours.subtext}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-shop-border mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.businessName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
