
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
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from '@/components/ui/button';
import AnimatedWrapper from '../ui/animated-wrapper';
import Autoplay from "embla-carousel-autoplay";
import React, { useEffect, useState } from 'react';

const caseStudiesData = [
  {
    id: 'caseStudy1',
    client: 'Tech Innovators Inc.',
    industry: 'SaaS',
    challenge: 'Low organic visibility and high customer acquisition costs.',
    solution: 'A comprehensive SEO overhaul and targeted content marketing strategy.',
    results: 'Achieved a 312% increase in organic traffic and a 45% reduction in CPA within 6 months.',
    metric: '312% increase in organic traffic',
  },
  {
    id: 'caseStudy2',
    client: 'E-commerce Giants',
    industry: 'Retail',
    challenge: 'Stagnant sales and declining social media engagement.',
    solution: 'Launched data-driven PPC campaigns and viral social media marketing initiatives.',
    results: 'Boosted online sales by 150% and grew social media following by 500k+.',
    metric: '150% boost in online sales',
  },
  {
    id: 'caseStudy3',
    client: 'Future Health',
    industry: 'Healthcare',
    challenge: 'Difficulty in reaching and educating a niche patient audience.',
    solution: 'Developed an authoritative content hub and a targeted email nurturing sequence.',
    results: 'Generated over 20,000 qualified leads and established the brand as a thought leader.',
    metric: '20k+ qualified leads generated',
  }
];

export default function CaseStudies() {
  const images = PlaceHolderImages.filter(img => img.id.startsWith('caseStudy'));
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) {
      return
    }
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap())
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  return (
    <section id="case-studies" className="py-16 sm:py-24 w-full bg-secondary">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-foreground">
            Success Stories That Speak
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            Discover how we've helped businesses like yours achieve remarkable growth.
          </p>
        </AnimatedWrapper>
        <AnimatedWrapper delay={200} className="mt-12">
          <Carousel
            setApi={setApi}
            plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {caseStudiesData.map((study, index) => {
                const image = images.find(img => img.id === study.id) || images[0];
                return (
                  <CarouselItem key={index}>
                    <div className="p-1">
                      <Card className="overflow-hidden bg-card border">
                        <div className="grid md:grid-cols-2">
                           <div className="relative h-64 md:h-auto min-h-[300px]">
                            <Image
                              src={image.imageUrl}
                              alt={`Case study for ${study.client}`}
                              fill
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-cover"
                              data-ai-hint={image.imageHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                          </div>
                          <div className="p-8 md:p-12 flex flex-col justify-center">
                            <p className="text-sm font-semibold text-primary mb-2">{study.client} / {study.industry}</p>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-headline text-lg font-bold text-foreground">Challenge</h4>
                                    <p className="text-muted-foreground text-sm">{study.challenge}</p>
                                </div>
                                <div>
                                    <h4 className="font-headline text-lg font-bold text-foreground">Solution</h4>
                                    <p className="text-muted-foreground text-sm">{study.solution}</p>
                                </div>
                                <div>
                                    <h4 className="font-headline text-lg font-bold text-foreground">Results</h4>
                                    <p className="text-muted-foreground text-sm font-semibold text-green-600">{study.metric}</p>
                                    <p className="text-muted-foreground text-sm">{study.results}</p>
                                </div>
                            </div>
                            <Button variant="link" className="p-0 mt-6 self-start text-primary">View Full Case Study</Button>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
           <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                onClick={() => api?.scrollTo(i)}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${current === i ? 'w-4 bg-primary' : 'bg-primary/20 hover:bg-primary/40'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
