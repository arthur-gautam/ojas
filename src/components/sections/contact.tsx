
"use client";

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { submitContactForm } from '@/app/actions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin, Loader2 } from 'lucide-react';
import AnimatedWrapper from '../ui/animated-wrapper';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().optional(),
  service: z.string().min(1, "Please select a service."),
  budget: z.string().min(1, "Please select a budget range."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground" disabled={pending}>
            {pending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</> : "Send Message"}
        </Button>
    );
}

export default function Contact() {
  const [state, formAction] = useActionState(submitContactForm, { message: null, errors: {} });
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      message: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      if (Object.keys(state.errors ?? {}).length === 0) {
        toast({
          title: "Success!",
          description: state.message,
        });
        form.reset();
      } else {
         toast({
          variant: "destructive",
          title: "Oops!",
          description: state.message,
        });
      }
    }
  }, [state, toast, form]);

  return (
    <section id="contact" className="py-16 sm:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <AnimatedWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center text-white">Get in Touch</h2>
          <p className="mt-4 text-lg text-white/80 text-center max-w-2xl mx-auto">
            Ready to start your project? Fill out the form below, and we'll contact you to schedule a free consultation.
          </p>
        </AnimatedWrapper>
        <div className="mt-12 grid lg:grid-cols-2 gap-12">
            <AnimatedWrapper delay={100}>
                <Card className="bg-white/5 backdrop-blur-sm border-white/20">
                    <CardHeader>
                        <CardTitle className="font-headline text-white">Send us a Message</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form action={formAction} className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                     <FormField control={form.control} name="name" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-white/80">Full Name</FormLabel>
                                            <FormControl><Input placeholder="John Doe" {...field} className="bg-white/10 text-white placeholder:text-white/60 border-white/20 focus:ring-primary" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="email" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-white/80">Email Address</FormLabel>
                                            <FormControl><Input type="email" placeholder="john@example.com" {...field} className="bg-white/10 text-white placeholder:text-white/60 border-white/20 focus:ring-primary" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="phone" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-white/80">Phone Number (Optional)</FormLabel>
                                            <FormControl><Input type="tel" placeholder="(555) 123-4567" {...field} className="bg-white/10 text-white placeholder:text-white/60 border-white/20 focus:ring-primary" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                     <FormField control={form.control} name="service" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-white/80">Service of Interest</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger className="bg-white/10 text-white border-white/20 focus:ring-primary"><SelectValue placeholder="Select a service" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="seo">SEO & Search Marketing</SelectItem>
                                                    <SelectItem value="social">Social Media Marketing</SelectItem>
                                                    <SelectItem value="ppc">PPC & Paid Advertising</SelectItem>
                                                    <SelectItem value="content">Content Marketing</SelectItem>
                                                    <SelectItem value="email">Email Marketing</SelectItem>
                                                    <SelectItem value="web">Web Design & Development</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="budget" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-white/80">Estimated Budget</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger className="bg-white/10 text-white border-white/20 focus:ring-primary"><SelectValue placeholder="Select a budget range" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                <SelectItem value="<5k">{'< $5,000'}</SelectItem>
                                                <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                                                <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                                                <SelectItem value="25k+">{'> $25,000'}</SelectItem>
                                                <SelectItem value="not-sure">Not Sure</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="message" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-white/80">Your Message</FormLabel>
                                        <FormControl><Textarea placeholder="Tell us about your project..." className="min-h-[120px] bg-white/10 text-white placeholder:text-white/60 border-white/20 focus:ring-primary" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}/>
                                <SubmitButton />
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </AnimatedWrapper>
            <AnimatedWrapper delay={200} className="space-y-8">
                <div className="space-y-4">
                    <h3 className="font-headline text-2xl font-bold text-white">Contact Information</h3>
                    <div className="space-y-3 text-white/70">
                        <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary"/>123 Digital Ave, Tech City, 12345</p>
                        <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-primary"/>hello@ojasdigitalis.com</p>
                        <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary"/>+1 (555) 123-4567</p>
                    </div>
                </div>
                <div className="h-80 w-full rounded-lg overflow-hidden shadow-md">
                   <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.618037633393!2d-73.98784168478051!3d40.74844097932822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1626359599559!5m2!1sen!2sus"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Office Location"
                    ></iframe>
                </div>
            </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
