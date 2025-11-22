
"use client"

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Logo from './logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const serviceLinks = [
  { name: 'SEO & Search Marketing', href: '#services' },
  { name: 'Social Media Marketing', href: '#services' },
  { name: 'PPC & Paid Advertising', href: '#services' },
  { name: 'Content Marketing', href: '#services' },
  { name: 'Email Marketing', href: '#services' },
  { name: 'Web Design & Development', href: '#services' },
];

const companyLinks = [
  { name: 'About Us', href: '#process' },
  { name: 'Case Studies', href: '#case-studies' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
  { name: 'Careers', href: '#' },
];

const socialLinks = [
  { icon: Facebook, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Instagram, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-primary-foreground relative">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Logo className="text-white" />
            <p className="text-sm text-primary-foreground/70">
              Data-driven strategies that increase visibility, engagement, and ROI across all digital channels.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} className="text-primary-foreground/70 hover:text-white transition-colors">
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">Social media</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold mb-4 text-white">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-white transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold mb-4 text-white">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-white transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold mb-4 text-white">Join our Newsletter</h3>
            <p className="text-sm text-primary-foreground/70 mb-4">Get the latest digital marketing insights straight to your inbox.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Your email" className="bg-background/90 border-transparent text-foreground" />
              <Button type="submit" className="bg-accent text-accent-foreground">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/70">
          <p>&copy; {new Date().getFullYear()} Ojas Digitalis. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
