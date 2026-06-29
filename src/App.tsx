import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Perks from '@/components/sections/Perks'
import Contributions from '@/components/sections/Contributions'
import Stats from '@/components/sections/Stats'
import Highlights from '@/components/sections/Highlights'
import PartnersMentors from '@/components/sections/PartnersMentors'
import Testimonials from '@/components/sections/Testimonials'
import Resources from '@/components/sections/Resources'
import FAQ from '@/components/sections/FAQ'
import Careers from '@/components/sections/Careers'
import Newsletter from '@/components/sections/Newsletter'

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Perks />
        <Contributions />
        <Stats />
        <Highlights />
        <PartnersMentors />
        <Testimonials />
        <Resources />
        <FAQ />
        <Careers />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
