'use client'

import Link from 'next/link'
import { CheckCircle, ShoppingBag } from 'lucide-react'

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-tropical-cream py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center py-20">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
              <CheckCircle size={48} className="text-green-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-tropical-charcoal mb-4">
              Order Confirmed!
            </h1>
            <p className="text-lg text-tropical-charcoal/70 mb-2">
              Thank you for your purchase!
            </p>
            <p className="text-tropical-charcoal/70">
              We&apos;ve sent a confirmation email with your order details.
            </p>
          </div>

          <div className="bg-white rounded-cozy p-8 shadow-cozy mb-8">
            <h2 className="font-heading font-semibold text-xl text-tropical-charcoal mb-4">
              What&apos;s Next?
            </h2>
            <p className="text-tropical-charcoal/70 mb-6">
              Your order is being processed and will be shipped soon. You&apos;ll receive tracking information once your order ships.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-tropical text-white rounded-cozy font-semibold hover:shadow-cozy-lg transition-all hover:scale-105"
            >
              <ShoppingBag size={20} className="mr-2" />
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-tropical-beige text-tropical-charcoal rounded-cozy font-semibold hover:bg-tropical-cream transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
