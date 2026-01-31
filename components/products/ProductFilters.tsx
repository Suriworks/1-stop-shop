'use client'

interface ProductFiltersProps {
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  priceRange: [number, number]
  setPriceRange: (range: [number, number]) => void
  selectedBrand: string
  setSelectedBrand: (brand: string) => void
}

export default function ProductFilters({
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  selectedBrand,
  setSelectedBrand,
}: ProductFiltersProps) {
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'vape-devices', label: 'Vape Devices' },
    { value: 'e-liquids', label: 'E-Liquids' },
    { value: 'accessories', label: 'Accessories' },
  ]

  const brands = [
    { value: 'all', label: 'All Brands' },
    { value: 'Tropical', label: 'Tropical' },
    { value: 'Ocean', label: 'Ocean' },
    { value: 'Sunset', label: 'Sunset' },
    { value: 'Paradise', label: 'Paradise' },
    { value: 'Beach', label: 'Beach' },
  ]

  return (
    <div className="bg-shop-card rounded-cozy p-6 border border-shop-border sticky top-24 shadow-shop">
      <h3 className="font-heading font-semibold text-lg text-white mb-6 tracking-wide">
        FILTERS
      </h3>

      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-shop-amber text-sm uppercase tracking-wider mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label
              key={category.value}
              className="flex items-center space-x-2 cursor-pointer hover:text-shop-amber transition-colors"
            >
              <input
                type="radio"
                name="category"
                value={category.value}
                checked={selectedCategory === category.value}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-4 h-4 text-shop-amber focus:ring-shop-amber bg-shop-charcoal border-shop-border"
              />
              <span className="text-sm text-gray-400">{category.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <h4 className="font-semibold text-shop-amber text-sm uppercase tracking-wider mb-3">Price Range</h4>
        <div className="space-y-3">
          <input
            type="range"
            min="0"
            max="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full accent-shop-amber"
          />
          <div className="flex justify-between text-sm text-shop-muted">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <h4 className="font-semibold text-shop-amber text-sm uppercase tracking-wider mb-3">Brand</h4>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label
              key={brand.value}
              className="flex items-center space-x-2 cursor-pointer hover:text-shop-amber transition-colors"
            >
              <input
                type="radio"
                name="brand"
                value={brand.value}
                checked={selectedBrand === brand.value}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-4 h-4 text-shop-amber focus:ring-shop-amber bg-shop-charcoal border-shop-border"
              />
              <span className="text-sm text-gray-400">{brand.label}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          setSelectedCategory('all')
          setPriceRange([0, 100])
          setSelectedBrand('all')
        }}
        className="mt-6 w-full px-4 py-3 bg-shop-charcoal border border-shop-border text-gray-300 rounded-cozy hover:bg-shop-amber hover:text-shop-dark hover:border-shop-amber transition-colors text-sm font-semibold"
      >
        Reset Filters
      </button>
    </div>
  )
}
