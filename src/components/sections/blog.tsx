import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AnimatedWrapper from '@/components/ui/animated-wrapper';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 'blog1',
    category: 'SEO',
    title: 'The Future of SEO: AI-Powered Search and Beyond',
    excerpt: 'Explore how artificial intelligence is reshaping search engine optimization and what it means for your business.',
    date: 'July 15, 2024',
    readTime: '6 min read',
  },
  {
    id: 'blog2',
    category: 'Content Marketing',
    title: 'Creating Content That Converts: A Step-by-Step Guide',
    excerpt: 'Learn the art and science of crafting compelling content that drives action and boosts your bottom line.',
    date: 'July 10, 2024',
    readTime: '8 min read',
  },
  {
    id: 'blog3',
    category: 'PPC',
    title: 'Maximizing ROI with Performance Max Campaigns',
    excerpt: 'A deep dive into Google\'s PMax campaigns and how to leverage them for optimal ad performance.',
    date: 'July 5, 2024',
    readTime: '5 min read',
  },
];

export default function Blog() {
  const images = PlaceHolderImages.filter(img => img.id.startsWith('blog'));

  return (
    <section id="blog" className="py-16 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-white">
            Latest Digital Marketing Insights
          </h2>
          <p className="mt-4 text-lg text-white/80 text-center max-w-2xl mx-auto">
            Stay ahead of the curve with our expert analysis and actionable tips.
          </p>
        </AnimatedWrapper>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => {
            const image = images.find(img => img.id === post.id) || images[0];
            return (
              <AnimatedWrapper key={post.id} delay={index * 100}>
                <Card className="group h-full flex flex-col overflow-hidden bg-white/5 backdrop-blur-sm border-white/20">
                  <div className="relative overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={`Blog post about ${post.title}`}
                      width={600}
                      height={400}
                      className="object-cover w-full h-auto transition-transform duration-500 group-hover:scale-110"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                  <CardContent className="p-6 flex flex-col flex-grow">
                    <div className="flex-grow">
                        <Badge variant="secondary" className="mb-2 bg-purple/10 text-purple">{post.category}</Badge>
                        <h3 className="font-headline text-xl font-bold mb-2">
                          <Link href="#" className="hover:text-primary transition-colors text-white">{post.title}</Link>
                        </h3>
                        <p className="text-white/70 text-sm mb-4">{post.excerpt}</p>
                    </div>
                    <div className="text-xs text-white/60 mt-4 mb-4">
                      {post.date} &middot; {post.readTime}
                    </div>
                     <Link href="#" className="font-semibold text-primary inline-flex items-center group/link">
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </Link>
                  </CardContent>
                </Card>
              </AnimatedWrapper>
            );
          })}
        </div>
        <AnimatedWrapper className="text-center mt-12">
            <Button size="lg" variant="outline" className="text-white border-white/50 hover:bg-white/10 hover:text-white">View All Articles</Button>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
