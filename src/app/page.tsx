import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import ClientLogos from '@/components/sections/client-logos';
import Services from '@/components/sections/services';
import Stats from '@/components/sections/stats';
import Process from '@/components/sections/process';
import CaseStudies from '@/components/sections/case-studies';
import Testimonials from '@/components/sections/testimonials';
import Team from '@/components/sections/team';
import Blog from '@/components/sections/blog';
import CtaBanner from '@/components/sections/cta-banner';
import Faq from '@/components/sections/faq';
import Contact from '@/components/sections/contact';
import Chatbot from '@/components/chatbot/chatbot';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <ClientLogos />
        <Services />
        <Stats />
        <Process />
        <CaseStudies />
        <Testimonials />
        <Team />
        <Blog />
        <CtaBanner />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
