'use client'

import { useState } from 'react'
import { Camera, Plus, X, Save, ExternalLink } from 'lucide-react'

interface Photo {
  id: number
  src: string
  alt: string
}

export default function AddPhotosPage() {
  const [photos, setPhotos] = useState<Photo[]>([
    { id: 1, src: '', alt: 'Store Photo 1' }
  ])
  const [copiedCode, setCopiedCode] = useState(false)

  const addPhoto = () => {
    setPhotos([...photos, { id: photos.length + 1, src: '', alt: `Store Photo ${photos.length + 1}` }])
  }

  const removePhoto = (id: number) => {
    setPhotos(photos.filter(p => p.id !== id))
  }

  const updatePhoto = (id: number, field: 'src' | 'alt', value: string) => {
    setPhotos(photos.map(p => p.id === id ? { ...p, [field]: value } : p))
  }

  const generateCode = () => {
    const validPhotos = photos.filter(p => p.src.trim() !== '')
    const code = `const googleMapsPhotos: Array<{ id: number; src: string; alt: string }> = ${JSON.stringify(validPhotos, null, 2)}`
    navigator.clipboard.writeText(code)
    setCopiedCode(true)
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const validPhotos = photos.filter(p => p.src.trim() !== '')

  return (
    <div className="min-h-screen bg-tropical-cream py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-cozy-lg shadow-cozy-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-heading font-bold text-tropical-charcoal mb-2">
                Add Google Maps Photos
              </h1>
              <p className="text-tropical-charcoal/70">
                Paste photo URLs from Google Maps to add them to your gallery
              </p>
            </div>
            <div className="bg-tropical-cream rounded-full p-4">
              <Camera size={32} className="text-tropical-coral" />
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-gradient-to-r from-tropical-cream to-tropical-beige rounded-cozy p-6 mb-8">
            <h2 className="font-heading font-semibold text-lg text-tropical-charcoal mb-3">
              How to Get Photo URLs:
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-tropical-charcoal/70 text-sm">
              <li>Go to your <a href="https://www.google.com/maps/place/Tropical+Smoke+%26+Vape+Shop+%231/@29.4234421,-98.4641175,17z/data=!3m1!4b1!4m6!3m5!1s0x865cf7a6d285e1b5:0x1b2b6a5e937130f0!8m2!3d29.4234421!4d-98.4615426!16s%2Fg%2F11w_j3l3dp?entry=ttu" target="_blank" rel="noopener noreferrer" className="text-tropical-coral hover:underline inline-flex items-center">
                  Google Maps listing <ExternalLink size={14} className="ml-1" />
                </a>
              </li>
              <li>Scroll to the &quot;Photos&quot; section</li>
              <li>Click on a photo to view it full size</li>
              <li>Right-click the photo → &quot;Copy image address&quot; (or inspect element to get URL)</li>
              <li>Paste the URL in the form below</li>
            </ol>
          </div>

          {/* Photo Form */}
          <div className="space-y-4 mb-6">
            {photos.map((photo, index) => (
              <div key={photo.id} className="border border-tropical-beige rounded-cozy p-4 bg-tropical-cream/30">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-tropical-charcoal">
                    Photo {index + 1}
                  </h3>
                  {photos.length > 1 && (
                    <button
                      onClick={() => removePhoto(photo.id)}
                      className="text-red-500 hover:text-red-600 transition-colors"
                      aria-label="Remove photo"
                    >
                      <X size={20} />
                    </button>
                  )}
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-1">
                      Photo URL *
                    </label>
                    <input
                      type="url"
                      value={photo.src}
                      onChange={(e) => updatePhoto(photo.id, 'src', e.target.value)}
                      placeholder="https://lh5.googleusercontent.com/p/AF1Qip..."
                      className="w-full px-4 py-2 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-tropical-charcoal mb-1">
                      Description (Alt Text)
                    </label>
                    <input
                      type="text"
                      value={photo.alt}
                      onChange={(e) => updatePhoto(photo.id, 'alt', e.target.value)}
                      placeholder="Store Interior"
                      className="w-full px-4 py-2 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent"
                    />
                  </div>
                  {photo.src && (
                    <div className="mt-2">
                      <p className="text-xs text-tropical-charcoal/60 mb-2">Preview:</p>
                      <div className="relative w-full h-48 rounded-cozy overflow-hidden border border-tropical-beige">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = 'none'
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-tropical-beige text-tropical-charcoal/50 text-sm">
                          Invalid URL or image failed to load
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Add Photo Button */}
          <button
            onClick={addPhoto}
            className="w-full py-3 border-2 border-dashed border-tropical-beige rounded-cozy text-tropical-charcoal/70 hover:border-tropical-coral hover:text-tropical-coral transition-all flex items-center justify-center space-x-2 mb-6"
          >
            <Plus size={20} />
            <span>Add Another Photo</span>
          </button>

          {/* Generate Code */}
          {validPhotos.length > 0 && (
            <div className="bg-tropical-beige rounded-cozy p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-semibold text-tropical-charcoal mb-1">
                    Ready to Use!
                  </h3>
                  <p className="text-sm text-tropical-charcoal/70">
                    {validPhotos.length} photo{validPhotos.length !== 1 ? 's' : ''} ready
                  </p>
                </div>
                <button
                  onClick={generateCode}
                  className="inline-flex items-center px-6 py-3 bg-gradient-tropical text-white rounded-cozy font-semibold hover:shadow-cozy-lg transition-all"
                >
                  <Save size={18} className="mr-2" />
                  {copiedCode ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <div className="bg-white rounded p-4 overflow-x-auto">
                <pre className="text-xs text-tropical-charcoal">
                  <code>{`const googleMapsPhotos: Array<{ id: number; src: string; alt: string }> = ${JSON.stringify(validPhotos, null, 2)}`}</code>
                </pre>
              </div>
              <p className="text-xs text-tropical-charcoal/60 mt-3">
                Copy the code above and paste it into <code className="bg-white px-2 py-1 rounded text-tropical-coral">/components/home/GoogleMapsPhotos.tsx</code> to replace the empty array.
              </p>
            </div>
          )}

          {/* Quick Link */}
          <div className="mt-8 pt-6 border-t border-tropical-beige text-center">
            <a
              href="https://www.google.com/maps/place/Tropical+Smoke+%26+Vape+Shop+%231/@29.4234421,-98.4641175,17z/data=!3m1!4b1!4m6!3m5!1s0x865cf7a6d285e1b5:0x1b2b6a5e937130f0!8m2!3d29.4234421!4d-98.4615426!16s%2Fg%2F11w_j3l3dp?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-tropical-coral hover:text-tropical-orange transition-colors"
            >
              Open Google Maps to get photos
              <ExternalLink size={16} className="ml-2" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
