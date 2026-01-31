'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Plus, Edit, Trash2, Search, Eye, Package } from 'lucide-react'
import { getAllProducts, deleteProduct, type Product } from '@/lib/products'
import Image from 'next/image'

export default function AdminProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = () => {
    const allProducts = getAllProducts()
    setProducts(allProducts)
  }

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deleteProduct(id)
      loadProducts()
      setDeleteConfirm(null)
    } else {
      setDeleteConfirm(id)
    }
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-tropical-cream py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-heading font-bold text-tropical-charcoal mb-2">
                Product Management
              </h1>
              <p className="text-tropical-charcoal/70">
                Manage your product catalog
              </p>
            </div>
            <Link
              href="/admin/products/add"
              className="inline-flex items-center px-6 py-3 bg-gradient-tropical text-white rounded-cozy font-semibold hover:shadow-cozy-lg transition-all hover:scale-105"
            >
              <Plus size={20} className="mr-2" />
              Add New Product
            </Link>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-tropical-charcoal/50" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent bg-white"
            >
              <option value="all">All Categories</option>
              <option value="vape-devices">Vape Devices</option>
              <option value="e-liquids">E-Liquids</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>
        </div>

        {/* Products Count */}
        <div className="mb-6 text-sm text-tropical-charcoal/70">
          Showing {filteredProducts.length} of {products.length} product{products.length !== 1 ? 's' : ''}
        </div>

        {/* Products Table */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-cozy-lg shadow-cozy p-12 text-center">
            <Package size={64} className="mx-auto text-tropical-charcoal/30 mb-4" />
            <h3 className="text-xl font-heading font-semibold text-tropical-charcoal mb-2">
              No products found
            </h3>
            <p className="text-tropical-charcoal/70 mb-6">
              {searchTerm || selectedCategory !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'Get started by adding your first product'}
            </p>
            {!searchTerm && selectedCategory === 'all' && (
              <Link
                href="/admin/products/add"
                className="inline-flex items-center px-6 py-3 bg-gradient-tropical text-white rounded-cozy font-semibold hover:shadow-cozy-lg transition-all"
              >
                <Plus size={20} className="mr-2" />
                Add Your First Product
              </Link>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-cozy-lg shadow-cozy overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-tropical-cream">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-tropical-charcoal">Image</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-tropical-charcoal">Product</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-tropical-charcoal">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-tropical-charcoal">Price</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-tropical-charcoal">Stock</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-tropical-charcoal">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-tropical-beige">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-tropical-cream/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="w-16 h-16 rounded-cozy overflow-hidden bg-tropical-beige">
                          {product.images[0] && (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-tropical-charcoal">{product.name}</div>
                        <div className="text-sm text-tropical-charcoal/60">{product.brand}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-tropical-beige text-tropical-charcoal rounded-full text-xs font-semibold capitalize">
                          {product.category.replace('-', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-tropical-coral">
                          ${product.price.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {product.inStock ? (
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                            In Stock
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                            Out of Stock
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <Link
                            href={`/products/${product.id}`}
                            target="_blank"
                            className="p-2 text-tropical-teal hover:bg-tropical-cream rounded-cozy transition-colors"
                            title="View"
                          >
                            <Eye size={18} />
                          </Link>
                          <Link
                            href={`/admin/products/${product.id}`}
                            className="p-2 text-tropical-coral hover:bg-tropical-cream rounded-cozy transition-colors"
                            title="Edit"
                          >
                            <Edit size={18} />
                          </Link>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-cozy transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        {deleteConfirm === product.id && (
                          <div className="absolute mt-2 p-3 bg-white border border-red-200 rounded-cozy shadow-cozy z-10">
                            <p className="text-sm text-tropical-charcoal mb-2">Delete this product?</p>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleDelete(product.id)}
                                className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(null)}
                                className="px-3 py-1 bg-tropical-beige text-tropical-charcoal rounded text-sm hover:bg-tropical-cream"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Back to Admin */}
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center text-tropical-charcoal/70 hover:text-tropical-coral transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
