import Hero from '@/components/home/Hero'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import AboutSection from '@/components/home/AboutSection'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import LoyaltyRewards from '@/components/home/LoyaltyRewards'
import GoogleMapsPhotos from '@/components/home/GoogleMapsPhotos'
import LocationHours from '@/components/home/LocationHours'

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <FeaturedProducts />
      <AboutSection />
      <WhyChooseUs />
      <LoyaltyRewards />
      <GoogleMapsPhotos />
      <LocationHours />
    </div>
  )
}
