'use client'

import { useState, useEffect } from 'react'
import ProductCard from '@/components/products/ProductCard'
import ProductFilters from '@/components/products/ProductFilters'
import { getAllProducts, getProductsByCategory, type Product } from '@/lib/products'

export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100])
  const [selectedBrand, setSelectedBrand] = useState<string>('all')

  useEffect(() => {
    const products = getAllProducts()
    setAllProducts(products)
  }, [])

  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1]
    const brandMatch = selectedBrand === 'all' || product.brand === selectedBrand
    return categoryMatch && priceMatch && brandMatch
  })

  return (
    <div className="min-h-screen bg-shop-dark">
      {/* Products banner – distinct “inside” look */}
      <div className="bg-shop-charcoal border-b border-shop-border py-12 px-4">
        <div className="container mx-auto text-center">
          <p className="text-shop-amber font-heading text-sm tracking-[0.2em] uppercase mb-2">
            Shop
          </p>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white tracking-tight mb-3">
            OUR PRODUCTS
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            Premium glass, vape devices, e-liquids & accessories. Filter by category, brand, or price.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar – dark panel */}
          <div className="lg:col-span-1">
            <ProductFilters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
            />
          </div>

          {/* Products Grid – different card style */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-shop-muted text-sm">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-16 bg-shop-charcoal rounded-cozy border border-shop-border">
                <p className="text-shop-muted text-lg">
                  No products match your filters. Try adjusting the filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
