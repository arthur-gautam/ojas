"use client";

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star, Quote } from 'lucide-react';
import AnimatedWrapper from '../ui/animated-wrapper';
import Autoplay from "embla-carousel-autoplay";

const testimonialsData = [
  {
    id: 'testimonial1',
    quote: 'Ojas Digitalis completely transformed our online presence. Their data-driven approach delivered results beyond our expectations. Our organic traffic is up 300%!',
    name: 'Sarah Johnson',
    title: 'CEO, Tech Innovators Inc.',
    rating: 5,
  },
  {
    id: 'testimonial2',
    quote: 'The team at Ojas is top-notch. Their expertise in PPC and social media marketing has been a game-changer for our e-commerce business. Highly recommended!',
    name: 'Michael Chen',
    title: 'Founder, E-commerce Giants',
    rating: 5,
  },
  {
    id: 'testimonial3',
    quote: 'Working with Ojas Digitalis felt like having an in-house team of experts. Their strategic insights and flawless execution have been invaluable to our growth.',
    name: 'Emily Rodriguez',
    title: 'Marketing Director, Future Health',
    rating: 5,
  }
];

export default function Testimonials() {
  const images = PlaceHolderImages.filter(img => img.id.startsWith('testimonial'));

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-white">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-white/80 text-center max-w-2xl mx-auto">
            Real stories from businesses we've helped to succeed and grow.
          </p>
        </AnimatedWrapper>
        <AnimatedWrapper delay={200} className="mt-12">
          <Carousel
            plugins={[Autoplay({ delay: 6000, stopOnInteraction: true })]}
            opts={{
              align: "start",
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonialsData.map((testimonial, index) => {
                const image = images.find(img => img.id === testimonial.id) || images[0];
                return (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-4 h-full">
                      <Card className="h-full flex flex-col bg-white/5 backdrop-blur-sm border-white/20">
                        <CardContent className="p-6 flex-grow flex flex-col justify-between">
                            <div>
                                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                                <p className="font-accent italic text-lg text-white mb-6 min-h-[140px]">
                                    "{testimonial.quote}"
                                </p>
                            </div>
                            <div>
                                <div className="flex items-center gap-4">
                                    <Image
                                        src={image.imageUrl}
                                        alt={`Photo of ${testimonial.name}`}
                                        width={60}
                                        height={60}
                                        className="rounded-full"
                                        data-ai-hint={image.imageHint}
                                    />
                                    <div>
                                        <p className="font-bold text-white">{testimonial.name}</p>
                                        <p className="text-sm text-white/70">{testimonial.title}</p>
                                    </div>
                                </div>
                                <div className="flex mt-4">
                                    {Array(testimonial.rating).fill(0).map((_, i) => (
                                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
