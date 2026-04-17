import { Hero } from '@/components/landing/hero'
import { FeatureGrid } from '@/components/landing/feature-grid'
import { ResearchStrip } from '@/components/landing/research-strip'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Feature Grid */}
      <FeatureGrid />

      {/* Research Strip */}
      <ResearchStrip />

      {/* Final CTA */}
      <section className="px-6 lg:px-8 py-24 border-t border-white/10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to rediscover your digital treasures?
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Join the constellation and transform how you connect with your saved content.
          </p>
          
          <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 to-cyan-400 text-white hover:from-purple-600 hover:to-cyan-500 glow text-lg px-8 py-6">
            <Link href="/onboarding" className="flex items-center gap-2">
              Start Your Journey
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 lg:px-8 py-12">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400">
              <span className="text-white text-sm font-bold">E</span>
            </div>
            <span className="text-white font-semibold">EchoVault</span>
          </div>
          
          <div className="flex items-center gap-8 text-white/60">
            <Link href="/research" className="hover:text-white transition-colors">
              Design Process
            </Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">
              Dashboard
            </Link>
            <span className="text-sm">
              Built by Aryan Choudhary
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}