import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Users, Target, FileText, Mail, Code, ArrowRight } from 'lucide-react';
import AnimatedWrapper from '@/components/ui/animated-wrapper';
import Link from 'next/link';

const services = [
  {
    icon: Search,
    title: 'SEO & Search Marketing',
    description: 'Boost your visibility and rank higher on search engines to attract organic traffic.',
  },
  {
    icon: Users,
    title: 'Social Media Marketing',
    description: 'Engage with your audience and build a strong brand presence on social platforms.',
  },
  {
    icon: Target,
    title: 'PPC & Paid Advertising',
    description: 'Drive targeted traffic and generate leads with effective pay-per-click campaigns.',
  },
  {
    icon: FileText,
    title: 'Content Marketing',
    description: 'Create valuable content that attracts, educates, and converts your target audience.',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Nurture leads and build customer loyalty with personalized email campaigns.',
  },
  {
    icon: Code,
    title: 'Web Design & Development',
    description: 'Get a stunning, high-performance website that delivers an exceptional user experience.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-white">
            360° Digital Marketing Services
          </h2>
          <p className="mt-4 text-lg text-white/80 text-center max-w-2xl mx-auto">
            Comprehensive solutions to dominate every digital touchpoint and drive measurable results.
          </p>
        </AnimatedWrapper>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedWrapper key={index} delay={index * 100}>
              <Card className="h-full group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 hover:border-primary bg-white/5 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary">
                    <service.icon className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <CardTitle className="font-headline text-xl text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/70 mb-4">{service.description}</p>
                   <Link href="#" className="font-semibold text-primary inline-flex items-center group/link">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                   </Link>
                </CardContent>
              </Card>
            </AnimatedWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
