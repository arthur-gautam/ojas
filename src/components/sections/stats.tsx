import { Award, Briefcase, Zap, TrendingUp } from 'lucide-react';
import AnimatedCounter from '@/components/ui/animated-counter';
import AnimatedWrapper from '../ui/animated-wrapper';

const stats = [
  { icon: Briefcase, value: 500, label: 'Projects Delivered', suffix: '+' },
  { icon: TrendingUp, value: 185, label: 'Average ROI Increase', suffix: '%' },
  { icon: Zap, value: 3000000, label: 'Leads Generated', suffix: '+' },
  { icon: Award, value: 50, label: 'Industry Awards', suffix: '+' },
];

export default function Stats() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-primary to-deep-blue text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <AnimatedWrapper key={index} delay={index * 100}>
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-white/10 rounded-full">
                    <stat.icon className="h-8 w-8 text-accent" />
                  </div>
                </div>
                <h3 className="font-headline text-5xl font-bold text-white">
                  <AnimatedCounter target={stat.value} />
                  {stat.suffix}
                </h3>
                <p className="mt-2 text-lg text-primary-foreground/80">{stat.label}</p>
              </div>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
