import Navbar from '@/components/sapphire/Navbar';
import Hero from '@/components/sapphire/Hero';
import Features from '@/components/sapphire/Features';
import WaitlistForm from '@/components/sapphire/WaitlistForm';
import HowItWorksAndEcosystem from '@/components/sapphire/HowItWorksAndEcosystem';
import Showcase from '@/components/sapphire/Showcase';
import FAQAndFooter from '@/components/sapphire/FAQAndFooter';

export default function SapphireLandingPage() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <div className="relative z-10">
        <Features />
        <Showcase />
        <HowItWorksAndEcosystem />
        <WaitlistForm />
        <FAQAndFooter />
      </div>

      {/* Global Background Glows */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-cyan-600/10 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/4" />
      </div>
    </main>
  );
}
