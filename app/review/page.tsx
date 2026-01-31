'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, X, Star, Info } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { SITE_CONFIG } from '@/lib/site-config'

export default function ReviewPage() {
  const router = useRouter()
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [photos, setPhotos] = useState<File[]>([])
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const newPhotos = [...photos, ...files]
    setPhotos(newPhotos)

    // Create previews
    const newPreviews: string[] = []
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        newPreviews.push(reader.result as string)
        setPhotoPreviews([...photoPreviews, ...newPreviews])
      }
      reader.readAsDataURL(file)
    })
  }

  const removePhoto = (index: number) => {
    const newPhotos = photos.filter((_, i) => i !== index)
    const newPreviews = photoPreviews.filter((_, i) => i !== index)
    setPhotos(newPhotos)
    setPhotoPreviews(newPreviews)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (rating === 0) {
      alert('Please select a star rating')
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Save review data locally (for your records)
    const reviewData = {
      rating,
      reviewText,
      timestamp: new Date().toISOString(),
      photoCount: photos.length,
    }
    
    // Store locally (you can send this to your backend/database)
    const existingReviews = JSON.parse(localStorage.getItem('1stop-reviews') || '[]')
    existingReviews.push(reviewData)
    localStorage.setItem('1stop-reviews', JSON.stringify(existingReviews))
    
    const googleMapsUrl = SITE_CONFIG.googleMapsUrl
    
    // Show success message with instructions
    const message = `Thank you for your review!\n\nTo post it on Google Maps:\n1. A new tab will open to Google Maps\n2. Click "Write a review"\n3. Select ${rating} star${rating > 1 ? 's' : ''}\n4. Paste your review text\n5. Upload your photos\n\nYour review text has been copied to your clipboard!`
    
    // Copy review text to clipboard
    if (reviewText) {
      navigator.clipboard.writeText(reviewText).catch(() => {
        // Clipboard API might not be available
      })
    }
    
    alert(message)
    
    // Open Google Maps in new tab
    window.open(googleMapsUrl, '_blank')
    
    // Reset form
    setRating(0)
    setReviewText('')
    setPhotos([])
    setPhotoPreviews([])
    setIsSubmitting(false)
    
    // Redirect back to home after a delay
    setTimeout(() => {
      router.push('/')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-tropical-cream py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-cozy-lg shadow-cozy-lg overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-sunset p-6 text-white">
            <h1 className="text-2xl font-heading font-bold">
              1 Stop Smoke Shop – Colorado Springs
            </h1>
          </div>

          {/* Review Form */}
          <form onSubmit={handleSubmit} className="p-6">
            {/* User Identity Section */}
            <div className="flex items-start space-x-4 mb-6 pb-6 border-b border-tropical-beige">
              <div className="w-12 h-12 bg-gradient-tropical rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              <div className="flex-1">
                <div className="font-semibold text-tropical-charcoal mb-1">
                  1 Stop Smoke Shop
                </div>
                <div className="flex items-center text-sm text-tropical-charcoal/70">
                  <span>Posting publicly across Google</span>
                  <Info size={14} className="ml-1 text-tropical-charcoal/50" />
                </div>
              </div>
            </div>

            {/* Star Rating */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-tropical-charcoal mb-3">
                Rate your experience
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      size={40}
                      className={`transition-colors ${
                        star <= (hoveredRating || rating)
                          ? 'fill-tropical-orange text-tropical-orange'
                          : 'text-tropical-beige'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-sm text-tropical-charcoal/70 mt-2">
                  {rating === 5 && 'Excellent!'}
                  {rating === 4 && 'Great!'}
                  {rating === 3 && 'Good'}
                  {rating === 2 && 'Fair'}
                  {rating === 1 && 'Poor'}
                </p>
              )}
            </div>

            {/* Review Text Area */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                Share details of your own experience at this place
              </label>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share details of your own experience at this place"
                rows={6}
                className="w-full px-4 py-3 border border-tropical-beige rounded-cozy focus:outline-none focus:ring-2 focus:ring-tropical-coral focus:border-transparent resize-none"
              />
              <p className="text-xs text-tropical-charcoal/60 mt-2">
                {reviewText.length} characters
              </p>
            </div>

            {/* Photo Upload Section */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-tropical-charcoal mb-2">
                Add photos & videos
              </label>
              <input
                type="file"
                id="photo-upload"
                accept="image/*,video/*"
                multiple
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <label
                htmlFor="photo-upload"
                className="flex items-center justify-center space-x-2 px-6 py-4 border-2 border-dashed border-tropical-beige rounded-cozy text-tropical-charcoal/70 hover:border-tropical-coral hover:text-tropical-coral transition-all cursor-pointer"
              >
                <Camera size={20} />
                <span className="font-semibold">Add photos & videos</span>
              </label>

              {/* Photo Previews */}
              {photoPreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {photoPreviews.map((preview, index) => (
                    <div key={index} className="relative aspect-square rounded-cozy overflow-hidden group">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Remove photo"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-tropical-beige">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-2 text-tropical-charcoal/70 hover:text-tropical-charcoal transition-colors font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || rating === 0}
                className="px-8 py-2 bg-tropical-charcoal text-white rounded-cozy font-semibold hover:bg-tropical-charcoal/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Info Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6"
        >
          <div className="bg-tropical-cream rounded-cozy p-4 border border-tropical-beige">
            <div className="flex items-start space-x-3">
              <Info size={20} className="text-tropical-teal flex-shrink-0 mt-0.5" />
              <div className="text-sm text-tropical-charcoal/70">
                <p className="font-semibold text-tropical-charcoal mb-1">How it works:</p>
                <ol className="list-decimal list-inside space-y-1 ml-2">
                  <li>Fill out your review and rating above</li>
                  <li>Click &quot;Post&quot; to submit</li>
                  <li>Google Maps will open in a new tab</li>
                  <li>Complete your review directly on Google Maps</li>
                  <li>Your review text will be copied to your clipboard for easy pasting</li>
                </ol>
                <p className="mt-2 text-xs text-tropical-charcoal/60">
                  Note: Reviews must be posted directly on Google Maps. We&apos;ll help guide you there!
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
