'use client'

import { useState, useEffect } from 'react'
import { ShoppingCart, Star, Plus, Minus } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { getProductById, type Product } from '@/lib/products'

interface ProductDetailClientProps {
  productId: string
}

export default function ProductDetailClient({ productId }: ProductDetailClientProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  useEffect(() => {
    const foundProduct = getProductById(productId)
    setProduct(foundProduct || null)
  }, [productId])

  if (!product) {
    return (
      <div className="min-h-screen bg-shop-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-shop-muted mb-4">Product not found</p>
          <a href="/products" className="text-shop-amber hover:underline">
            Back to Products
          </a>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0] || '',
      })
    }
  }

  return (
    <div className="min-h-screen bg-shop-dark py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="relative aspect-square rounded-cozy overflow-hidden border border-shop-border shadow-shop mb-4 bg-shop-charcoal">
              <img
                src={product.images[selectedImage] || product.images[0] || ''}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-cozy overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-shop-amber shadow-shop-glow'
                        : 'border-shop-border hover:border-shop-muted'
                    }`}
                  >
                    <img src={image} alt={`${product.name} view ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <p className="text-sm text-shop-amber uppercase tracking-widest mb-2">{product.brand}</p>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 tracking-tight">
                {product.name}
              </h1>
              {product.rating && (
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={i < Math.floor(product.rating || 0) ? 'fill-shop-amber text-shop-amber' : 'text-shop-muted'}
                      />
                    ))}
                  </div>
                  <span className="text-shop-muted">{product.rating} ({product.reviews || 0} reviews)</span>
                </div>
              )}
            </div>

            <div className="mb-6">
              <p className="text-3xl font-heading font-bold text-shop-amber mb-2">${product.price.toFixed(2)}</p>
              {product.inStock ? (
                <p className="text-green-400 font-semibold">In Stock</p>
              ) : (
                <p className="text-red-400 font-semibold">Out of Stock</p>
              )}
            </div>

            <div className="mb-6">
              <p className="text-gray-400 leading-relaxed">{product.description}</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-300 mb-2">Quantity</label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 bg-shop-card border border-shop-border rounded-cozy hover:border-shop-amber text-white transition-colors"
                >
                  <Minus size={20} />
                </button>
                <span className="text-xl font-semibold text-white w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 bg-shop-card border border-shop-border rounded-cozy hover:border-shop-amber text-white transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full py-4 bg-shop-amber text-shop-dark rounded-cozy font-heading font-semibold hover:bg-shop-amber-light transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 mb-6 shadow-shop-glow"
            >
              <ShoppingCart size={20} />
              <span>Add to Cart</span>
            </button>

            {Object.keys(product.specifications).length > 0 && (
              <div className="border-t border-shop-border pt-6">
                <h3 className="font-heading font-semibold text-xl text-white mb-4 tracking-tight">Specifications</h3>
                <div className="space-y-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-shop-border/50">
                      <span className="text-shop-muted">{key}</span>
                      <span className="text-white font-semibold">{value as string}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 bg-shop-card rounded-cozy p-8 border border-shop-border shadow-shop">
          <h2 className="font-heading font-semibold text-2xl text-white mb-4 tracking-tight">Product Details</h2>
          <p className="text-gray-400 leading-relaxed">{product.longDescription}</p>
        </div>
      </div>
    </div>
  )
}
