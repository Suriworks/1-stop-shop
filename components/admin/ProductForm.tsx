'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Save, X, Plus } from 'lucide-react'
import type { Product } from '@/lib/products'

interface ProductFormProps {
  product?: Product
  onSubmit: (data: any) => void
}

export default function ProductForm({ product, onSubmit }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    longDescription: '',
    price: '',
    category: 'vape-devices' as 'vape-devices' | 'e-liquids' | 'accessories',
    brand: '',
    images: [] as string[],
    inStock: true,
    rating: '',
    reviews: '',
    specifications: {} as Record<string, string>,
    featured: false,
  })

  const [newImageUrl, setNewImageUrl] = useState('')
  const [specKey, setSpecKey] = useState('')
  const [specValue, setSpecValue] = useState('')

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        longDescription: product.longDescription,
        price: product.price.toString(),
        category: product.category,
        brand: product.brand,
        images: product.images || [],
        inStock: product.inStock,
        rating: product.rating?.toString() || '',
        reviews: product.reviews?.toString() || '',
        specifications: product.specifications || {},
        featured: product.featured || false,
      })
    }
  }, [product])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const addImage = () => {
    if (newImageUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, newImageUrl.trim()],
      }))
      setNewImageUrl('')
    }
  }

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const addSpecification = () => {
    if (specKey.trim() && specValue.trim()) {
      setFormData(prev => ({
        ...prev,
        specifications: {
          ...prev.specifications,
          [specKey.trim()]: specValue.trim(),
        },
      }))
      setSpecKey('')
      setSpecValue('')
    }
  }

  const removeSpecification = (key: string) => {
    setFormData(prev => {
      const newSpecs = { ...prev.specifications }
      delete newSpecs[key]
      return {
        ...prev,
        specifications: newSpecs,
      }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const productData = {
      name: formData.name,
      description: formData.description,
      longDescription: formData.longDescription,
      price: parseFloat(formData.price),
      category: formData.category,
      brand: formData.brand,
      images: formData.images,
      inStock: formData.inStock,
      rating: formData.rating ? parseFloat(formData.rating) : undefined,
      reviews: formData.reviews ? parseInt(formData.reviews) : undefined,
      specifications: formData.specifications,
      featured: formData.featured,
    }

    onSubmit(productData)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-cozy-lg shadow-cozy p-8">
      {/* Basic Information */}
      <div className="mb-8">
        <h2 className="text-2xl font-heading font-bold text-tropical-charcoal mb-6">Basic Information</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
              Brand *
            </label>
            <input
              type="text"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
              >
                <option value="vape-devices">Vape Devices</option>
                <option value="e-liquids">E-Liquids</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                Price ($) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                step="0.01"
                min="0"
                required
                className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
              Short Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
              Long Description *
            </label>
            <textarea
              name="longDescription"
              value={formData.longDescription}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent resize-none"
            />
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="mb-8">
        <h2 className="text-2xl font-heading font-bold text-tropical-charcoal mb-6">Product Images</h2>
        
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="url"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Enter image URL"
              className="flex-1 px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
            />
            <button
              type="button"
              onClick={addImage}
              className="px-6 py-3 bg-tropical-teal text-white rounded-cozy font-semibold hover:bg-tropical-green transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>

          {formData.images.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {formData.images.map((image, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square rounded-cozy overflow-hidden bg-tropical-beige">
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Specifications */}
      <div className="mb-8">
        <h2 className="text-2xl font-heading font-bold text-tropical-charcoal mb-6">Specifications</h2>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <input
              type="text"
              value={specKey}
              onChange={(e) => setSpecKey(e.target.value)}
              placeholder="Specification name (e.g., Battery Capacity)"
              className="px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={specValue}
                onChange={(e) => setSpecValue(e.target.value)}
                placeholder="Value (e.g., 2000mAh)"
                className="flex-1 px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecification())}
              />
              <button
                type="button"
                onClick={addSpecification}
                className="px-4 py-3 bg-tropical-teal text-white rounded-cozy font-semibold hover:bg-tropical-green transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          {Object.keys(formData.specifications).length > 0 && (
            <div className="space-y-2">
              {Object.entries(formData.specifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between p-3 bg-tropical-cream rounded-cozy">
                  <span className="font-semibold text-tropical-charcoal">{key}:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-tropical-charcoal/70">{value}</span>
                    <button
                      type="button"
                      onClick={() => removeSpecification(key)}
                      className="text-red-500 hover:text-red-600"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Additional Options */}
      <div className="mb-8">
        <h2 className="text-2xl font-heading font-bold text-tropical-charcoal mb-6">Additional Options</h2>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                Rating (optional)
              </label>
              <input
                type="number"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                step="0.1"
                min="0"
                max="5"
                className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                Number of Reviews (optional)
              </label>
              <input
                type="number"
                name="reviews"
                value={formData.reviews}
                onChange={handleChange}
                min="0"
                className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={handleChange}
                className="w-5 h-5 text-tropical-coral focus:ring-tropical-coral rounded"
              />
              <span className="text-tropical-charcoal font-semibold">In Stock</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="w-5 h-5 text-tropical-coral focus:ring-tropical-coral rounded"
              />
              <span className="text-tropical-charcoal font-semibold">Featured Product</span>
            </label>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex items-center justify-end space-x-4 pt-6 border-t border-tropical-beige">
        <Link
          href="/admin/products"
          className="px-6 py-3 text-tropical-charcoal/70 hover:text-tropical-charcoal transition-colors font-semibold"
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="inline-flex items-center px-8 py-3 bg-gradient-tropical text-white rounded-cozy font-semibold hover:shadow-cozy-lg transition-all"
        >
          <Save size={20} className="mr-2" />
          {product ? 'Update Product' : 'Create Product'}
        </button>
      </div>
    </form>
  )
}
