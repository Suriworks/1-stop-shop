import EditProductClient from './EditProductClient'

// Generate static params for static export
export async function generateStaticParams() {
  // Return at least one placeholder for static export
  // Admin pages handle dynamic routing client-side
  return [{ id: 'new' }]
}

interface EditProductPageProps {
  params: { id: string }
}

export default function EditProductPage({ params }: EditProductPageProps) {
  return <EditProductClient />
}
