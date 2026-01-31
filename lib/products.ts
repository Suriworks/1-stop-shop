import productsData from '@/data/products.json'

export interface Product {
  id: string
  name: string
  description: string
  longDescription: string
  price: number
  category: 'vape-devices' | 'e-liquids' | 'accessories'
  brand: string
  images: string[]
  inStock: boolean
  rating?: number
  reviews?: number
  specifications: Record<string, string>
  featured?: boolean
  createdAt: string
  updatedAt: string
}

// Get all products
export function getAllProducts(): Product[] {
  if (typeof window !== 'undefined') {
    // Client-side: try localStorage first, fallback to JSON
    const stored = localStorage.getItem('tropical-products')
    if (stored) {
      try {
        return JSON.parse(stored) as Product[]
      } catch {
        return productsData as unknown as Product[]
      }
    }
  }
  return productsData as unknown as Product[]
}

// Get product by ID
export function getProductById(id: string): Product | undefined {
  const products = getAllProducts()
  return products.find(p => p.id === id)
}

// Get featured products
export function getFeaturedProducts(): Product[] {
  const products = getAllProducts()
  return products.filter(p => p.featured).slice(0, 4)
}

// Get products by category
export function getProductsByCategory(category: string): Product[] {
  const products = getAllProducts()
  if (category === 'all') return products
  return products.filter(p => p.category === category)
}

// Save products (client-side)
export function saveProducts(products: Product[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('tropical-products', JSON.stringify(products))
  }
}

// Add product
export function addProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
  const products = getAllProducts()
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  products.push(newProduct)
  saveProducts(products)
  return newProduct
}

// Update product
export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const products = getAllProducts()
  const index = products.findIndex(p => p.id === id)
  if (index === -1) return null
  
  products[index] = {
    ...products[index],
    ...updates,
    id, // Ensure ID doesn't change
    updatedAt: new Date().toISOString(),
  }
  saveProducts(products)
  return products[index]
}

// Delete product
export function deleteProduct(id: string): boolean {
  const products = getAllProducts()
  const index = products.findIndex(p => p.id === id)
  if (index === -1) return false
  
  products.splice(index, 1)
  saveProducts(products)
  return true
}
