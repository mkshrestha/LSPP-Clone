import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/public/Hero';
import About from '@/components/public/About';
import Perks from '@/components/public/Perks';
import Contributions from '@/components/public/Contributions';
import Stats from '@/components/public/Stats';
import Highlights from '@/components/public/Highlights';
import PartnersMentors from '@/components/public/PartnersMentors';
import Testimonials from '@/components/public/Testimonials';
import Resources from '@/components/public/Resources';
import FAQ from '@/components/public/FAQ';
import Careers from '@/components/public/Careers';
import Newsletter from '@/components/public/Newsletter';

const Home: React.FC = () => {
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
  );
};

export default Home;
