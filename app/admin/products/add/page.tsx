'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, X } from 'lucide-react'
import { addProduct } from '@/lib/products'
import ProductForm from '@/components/admin/ProductForm'

export default function AddProductPage() {
  const router = useRouter()

  const handleSubmit = (productData: any) => {
    addProduct(productData)
    router.push('/admin/products')
  }

  return (
    <div className="min-h-screen bg-tropical-cream py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Link
            href="/admin/products"
            className="inline-flex items-center text-tropical-charcoal/70 hover:text-tropical-coral transition-colors mb-4"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Products
          </Link>
          <h1 className="text-4xl font-heading font-bold text-tropical-charcoal">
            Add New Product
          </h1>
        </div>

        <ProductForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
