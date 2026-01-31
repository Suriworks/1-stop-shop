'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/context/CartContext'
import { CreditCard, Lock, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function CheckoutPage() {
  const router = useRouter()
  const { cartItems, getTotalPrice, clearCart } = useCart()
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  })
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    if (cartItems.length === 0) {
      router.push('/cart')
    }
  }, [cartItems.length, router])

  if (cartItems.length === 0) {
    return null
  }

  const subtotal = getTotalPrice()
  const tax = subtotal * 0.08
  const shipping = subtotal > 50 ? 0 : 5.99
  const total = subtotal + tax + shipping

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Clear cart and redirect to success page
    clearCart()
    router.push('/checkout/success')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-tropical-cream py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link
            href="/cart"
            className="inline-flex items-center text-tropical-charcoal/70 hover:text-tropical-coral transition-colors mb-4"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Cart
          </Link>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-tropical-charcoal">
            Checkout
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Information */}
            <div className="bg-white rounded-cozy p-6 shadow-cozy">
              <h2 className="font-heading font-semibold text-xl text-tropical-charcoal mb-6">
                Shipping Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-cozy p-6 shadow-cozy">
              <div className="flex items-center space-x-2 mb-6">
                <CreditCard size={24} className="text-tropical-coral" />
                <h2 className="font-heading font-semibold text-xl text-tropical-charcoal">
                  Payment Information
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    required
                    maxLength={19}
                    className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      required
                      maxLength={5}
                      className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      placeholder="123"
                      required
                      maxLength={4}
                      className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center space-x-2 text-sm text-tropical-charcoal/70">
                <Lock size={16} />
                <span>Your payment information is secure and encrypted</span>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-cozy p-6 shadow-cozy sticky top-24">
              <h2 className="font-heading font-semibold text-xl text-tropical-charcoal mb-6">
                Order Summary
              </h2>
              <div className="space-y-3 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-tropical-charcoal/70">
                    <span>
                      {item.name} x{item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-tropical-beige pt-4 space-y-2 mb-6">
                <div className="flex justify-between text-tropical-charcoal/70">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-tropical-charcoal/70">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-tropical-charcoal/70">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-tropical-beige pt-4 flex justify-between text-lg font-bold text-tropical-charcoal">
                  <span>Total</span>
                  <span className="text-tropical-coral">${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-gradient-tropical text-white rounded-cozy font-semibold hover:shadow-cozy-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Processing...' : 'Complete Order'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
