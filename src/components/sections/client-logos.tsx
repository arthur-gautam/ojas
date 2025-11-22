import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimatedWrapper from '@/components/ui/animated-wrapper';

const logos = PlaceHolderImages.filter(img => img.id.startsWith('logo'));

export default function ClientLogos() {
  const allLogos = [...logos, ...logos]; // Duplicate for seamless scroll

  return (
    <section className="py-16 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl font-bold text-center mb-12 text-white">
            Trusted by Leading Brands Worldwide
          </h2>
        </AnimatedWrapper>
        <div
          className="relative w-full overflow-hidden"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)' }}
        >
          <div className="flex animate-endless-scroll">
            {allLogos.map((logo, index) => (
              <div key={index} className="flex-shrink-0 w-48 mx-6 flex items-center justify-center">
                <Image
                  src={logo.imageUrl}
                  alt={logo.description}
                  width={140}
                  height={70}
                  className="object-contain filter contrast-0 brightness-200 hover:filter-none transition-all duration-300 ease-in-out"
                  data-ai-hint={logo.imageHint}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
