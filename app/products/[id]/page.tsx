import ProductDetailClient from './ProductDetailClient'

// Generate static params for all products (required for static export)
export async function generateStaticParams() {
  // Return all product IDs that should be pre-rendered
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
    { id: '7' },
    { id: '8' },
  ]
}

interface ProductDetailPageProps {
  params: { id: string }
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  return <ProductDetailClient productId={params.id} />
}
