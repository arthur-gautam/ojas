import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AnimatedWrapper from '@/components/ui/animated-wrapper';
import { PlayCircle, Award, Users, BarChart } from 'lucide-react';
import AnimatedTyping from '../ui/animated-typing';

const trustBadges = [
  { icon: Users, text: '500+ Clients' },
  { icon: Award, text: '15+ Years' },
  { icon: BarChart, text: '98% Satisfaction' },
];

export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center bg-gradient-to-br from-background via-blue-50 to-purple-50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0)_0,_rgba(255,255,255,0.8)_50%,_hsl(var(--background))_100%)]"></div>
       <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple/10 rounded-full filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-coral-orange/10 rounded-full filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <AnimatedWrapper>
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Transform Your Digital Presence with <span className="text-primary">360°</span> <br />
                <AnimatedTyping text="Marketing Solutions" className="text-electric-blue" />
              </h1>
            </AnimatedWrapper>
            <AnimatedWrapper delay={200}>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
                We deliver data-driven strategies that increase visibility, engagement, and ROI across all digital channels.
              </p>
            </AnimatedWrapper>
            <AnimatedWrapper delay={400} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" className="rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:scale-105 px-8">
                Start Your Journey
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/10 transition-all hover:scale-105 px-8">
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </AnimatedWrapper>
            <AnimatedWrapper delay={600} className="mt-10 flex items-center justify-center md:justify-start gap-6">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <badge.icon className="h-5 w-5 text-primary" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </AnimatedWrapper>
          </div>
          <AnimatedWrapper delay={300} className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl group">
             <Image
                src="https://picsum.photos/seed/hero-video/800/450"
                alt="Marketing demo video thumbnail"
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-500 group-hover:scale-105"
                data-ai-hint="marketing video"
              />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <button className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30" aria-label="Play video">
                    <PlayCircle className="h-12 w-12" />
                </button>
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
