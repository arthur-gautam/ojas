import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AnimatedWrapper from '../ui/animated-wrapper';
import Link from 'next/link';

export default function CtaBanner() {
  return (
    <section className="py-16 sm:py-24 bg-dark-gray text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-white">
            Ready to Accelerate Your Digital Growth?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Get a free, comprehensive digital marketing audit worth $500, and discover your untapped potential.
          </p>
        </AnimatedWrapper>
        <AnimatedWrapper delay={200} className="mt-8 max-w-lg mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="h-12 text-foreground text-base flex-grow"
              aria-label="Email for free audit"
            />
            <Button
              asChild
              size="lg"
              className="h-12 bg-accent hover:bg-accent/90 text-accent-foreground rounded-md shadow-lg shadow-accent/20 transition-all hover:scale-105"
            >
              <Link href="/audit">Get Started</Link>
            </Button>
          </div>
          <p className="text-xs text-primary-foreground/60 mt-4">
            No spam, just a 100% free, no-obligation audit.
          </p>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
