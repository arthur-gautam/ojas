import { Search, PencilRuler, Rocket, LineChart } from 'lucide-react';
import AnimatedWrapper from '../ui/animated-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

const processSteps = [
  {
    icon: Search,
    title: '1. Discovery & Audit',
    description: 'We dive deep into your brand, audience, and market landscape to identify opportunities and challenges.',
  },
  {
    icon: PencilRuler,
    title: '2. Strategy Development',
    description: 'Our team crafts a bespoke, data-driven marketing strategy tailored to your specific business goals.',
  },
  {
    icon: Rocket,
    title: '3. Implementation',
    description: 'We execute the strategy across all relevant channels, launching campaigns with precision and creativity.',
  },
  {
    icon: LineChart,
    title: '4. Optimization & Scaling',
    description: 'Continuous monitoring, analysis, and optimization ensure your campaigns deliver maximum ROI and growth.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-16 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-white">
            Our 360° Approach
          </h2>
          <p className="mt-4 text-lg text-white/80 text-center max-w-2xl mx-auto">
            A proven, iterative process designed for sustainable growth and market leadership.
          </p>
        </AnimatedWrapper>
        <div className="relative mt-16">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-white/20 -translate-y-1/2"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <AnimatedWrapper key={index} delay={index * 150}>
                <div className="relative h-full">
                  <Card className="h-full text-center bg-white/5 backdrop-blur-sm border-white/20">
                    <CardHeader className="items-center">
                       <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4 border-4 border-transparent lg:absolute lg:top-0 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
                          <step.icon className="h-8 w-8" />
                       </div>
                       <CardTitle className="font-headline text-xl pt-0 lg:pt-10 text-white">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-white/70">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </AnimatedWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
