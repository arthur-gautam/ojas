
'use client';

import { Calendar } from 'lucide-react';
import { InlineWidget } from 'react-calendly';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import AnimatedWrapper from '@/components/ui/animated-wrapper';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function BookCallPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-16 sm:py-24 bg-background surreal-gradient">
        <div className="container mx-auto px-4 flex items-center justify-center min-h-[80vh]">
          <AnimatedWrapper>
            <Card className="max-w-4xl w-full mx-auto shadow-2xl">
              <CardHeader className="text-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-12 h-12 text-primary" />
                </div>
                <CardTitle className="text-3xl font-headline">Book a Consultation</CardTitle>
                <CardDescription className="text-lg text-muted-foreground pt-2">
                  Choose a time that works for you. We're looking forward to speaking with you!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[650px] w-full">
                  <InlineWidget
                    url="https://calendly.com/your-calendly-link"
                    styles={{
                      height: '100%',
                      width: '100%',
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </AnimatedWrapper>
        </div>
      </main>
      <Footer />
    </>
  );
}
