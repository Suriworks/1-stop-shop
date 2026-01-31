'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getProductById, updateProduct } from '@/lib/products'
import ProductForm from '@/components/admin/ProductForm'
import type { Product } from '@/lib/products'

export default function EditProductClient() {
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const foundProduct = getProductById(productId)
    if (foundProduct) {
      setProduct(foundProduct)
    }
    setLoading(false)
  }, [productId])

  const handleSubmit = (productData: any) => {
    if (product) {
      updateProduct(product.id, productData)
      router.push('/admin/products')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-tropical-cream py-12">
        <div className="container mx-auto px-4">
          <p className="text-tropical-charcoal/70">Loading...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-tropical-cream py-12">
        <div className="container mx-auto px-4">
          <p className="text-tropical-charcoal/70">Product not found</p>
          <Link href="/admin/products" className="text-tropical-coral hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    )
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
            Edit Product
          </h1>
        </div>

        <ProductForm product={product} onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
