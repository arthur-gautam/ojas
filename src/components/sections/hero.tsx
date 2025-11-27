
import { Button } from '@/components/ui/button';
import AnimatedWrapper from '@/components/ui/animated-wrapper';
import { PlayCircle, Award, Users, BarChart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

const trustBadges = [
  { icon: Users, text: '500+ Clients' },
  { icon: Award, text: '15+ Years' },
  { icon: BarChart, text: '98% Satisfaction' },
];

export default function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="https://firebasestorage.googleapis.com/v0/b/studio-9184077163-e6f0d.firebasestorage.app/o/pexels-googledeepmind-17485658.jpg?alt=media&token=90019d9f-a410-4c40-af6a-8d4d1565cd66"
          className="absolute z-0 w-full h-full object-cover video-fade-in"
        >
        <source
            src="https://firebasestorage.googleapis.com/v0/b/studio-9184077163-e6f0d.firebasestorage.app/o/11904068_640_360_30fps.mp4?alt=media&token=40ba38a6-1542-4a38-aabc-db07e6a306ee"
            type="video/mp4"
        />
        Your browser does not support the video tag.
        </video>
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="container mx-auto px-4 z-10">
        <div className="text-center">
            <AnimatedWrapper>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Transform Your Digital Presence
              </h1>
            </AnimatedWrapper>
            <AnimatedWrapper delay={200}>
              <p className="mt-6 text-lg font-bold text-primary-foreground/80 max-w-xl mx-auto">
                We deliver data-driven strategies that increase visibility, engagement, and ROI across all digital channels.
              </p>
            </AnimatedWrapper>
            <AnimatedWrapper delay={400} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:scale-105 px-8">
                <Link href="/book">Book a Call</Link>
              </Button>
              <Button size="lg" variant="secondary" className="rounded-full bg-accent/20 text-white hover:bg-accent/30 transition-all hover:scale-105 px-8 border border-accent/30">
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </AnimatedWrapper>
            <AnimatedWrapper delay={600} className="mt-10 flex items-center justify-center gap-6">
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-sm font-medium text-primary-foreground/80">
                  <badge.icon className="h-5 w-5 text-accent" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </AnimatedWrapper>
          </div>
      </div>
    </section>
  );
}
