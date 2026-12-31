import About from '@/components/about/About';
import Arsenal from '@/components/arsenal/Arsenal';
import Contact from '@/components/contact/Contact';
import Hero from '@/components/hero/Hero';
import Navbar from '@/components/Navbar';
import OpeningSequence from '@/components/opening/OpeningSequence';
import Philosophy from '@/components/philosophy/Philosophy';
import ScrollIndicator from '@/components/ScrollIndicator';
import SelectedWorks from '@/components/works/SelectedWorks';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-midnight text-soft-white overflow-x-clip">
      {/* Subtle full-experience film grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] film-grain"
      />

      <OpeningSequence />
      <Navbar />
      <ScrollIndicator />

      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Arsenal />
        <SelectedWorks />
        <Philosophy />
        <Contact />
      </main>
    </div>
  );
}
