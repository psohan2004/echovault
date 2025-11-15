
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { InteractiveHeroSection } from '@/components/interactive-hero-section'
import { EnhancedFeaturesSection } from '@/components/enhanced-features-section'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { EnhancedCTASection } from '@/components/enhanced-cta-section'
import { AnimatedContourBackground } from '@/components/animated-contour-background'

export default async function HomePage() {
  const session = await getServerSession()

  // If user is logged in, redirect to dashboard
  if (session) {
    redirect('/dashboard')
  }

  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Animated contour background on landing page */}
      <AnimatedContourBackground />
      
      {/* Main content with proper z-index */}
      <div className="relative z-10">
        <InteractiveHeroSection />
        <EnhancedFeaturesSection />
        <HowItWorksSection />
        <EnhancedCTASection />
      </div>
    </div>
  )
}
