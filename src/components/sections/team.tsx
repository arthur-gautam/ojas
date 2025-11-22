
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimatedWrapper from '@/components/ui/animated-wrapper';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Twitter } from 'lucide-react';

const teamData = [
  { id: 'team1', name: 'Jessica Miller', role: 'Founder & CEO', socials: { linkedin: '#', twitter: '#' } },
  { id: 'team2', name: 'David Lee', role: 'Head of SEO', socials: { linkedin: '#', twitter: '#' } },
  { id: 'team3', name: 'Maria Garcia', role: 'Social Media Director', socials: { linkedin: '#', twitter: '#' } },
  { id: 'team4', name: 'Chris Evans', role: 'Lead Web Developer', socials: { linkedin: '#', twitter: '#' } },
];

export default function Team() {
  const images = PlaceHolderImages.filter(img => img.id.startsWith('team'));

  return (
    <section id="team" className="py-16 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-white">
            Meet Our Digital Experts
          </h2>
          <p className="mt-4 text-lg text-white/80 text-center max-w-2xl mx-auto">
            The passionate minds behind our data-driven strategies and creative campaigns.
          </p>
        </AnimatedWrapper>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {teamData.map((member, index) => {
            const image = images.find(img => img.id === member.id) || images[0];
            return (
              <AnimatedWrapper key={member.id} delay={index * 100}>
                <Card className="group overflow-hidden text-center bg-white/5 backdrop-blur-sm border-white/20 h-full flex flex-col">
                  <CardContent className="p-0 flex flex-col flex-grow">
                    <div className="relative">
                      <Image
                        src={image.imageUrl}
                        alt={`Photo of ${member.name}`}
                        width={400}
                        height={400}
                        className="object-cover w-full h-auto aspect-[1/1] transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={image.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-500 group-hover:opacity-75"></div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="flex gap-4">
                          <a href={member.socials.linkedin} className="text-white hover:text-accent transition-colors">
                            <Linkedin className="w-6 h-6" />
                          </a>
                          <a href={member.socials.twitter} className="text-white hover:text-accent transition-colors">
                            <Twitter className="w-6 h-6" />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col justify-center">
                      <h3 className="font-headline text-xl font-bold text-white">{member.name}</h3>
                      <p className="text-primary">{member.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
