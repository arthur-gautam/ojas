
'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { submitAuditForm } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Send, PartyPopper, Calendar } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import AnimatedWrapper from '@/components/ui/animated-wrapper';

const auditFormSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  website: z.string().url('Please enter a valid URL'),
  contactName: z.string().min(2, 'Contact name is required'),
  contactEmail: z.string().email('Please enter a valid email'),
  
  primaryGoals: z.array(z.string()).min(1, 'Please select at least one goal'),
  targetAudience: z.string().min(20, 'Please describe your target audience in at least 20 characters'),
  
  topCompetitors: z.string().min(3, 'Please list at least one competitor'),
  uniqueSellingProposition: z.string().min(20, 'Please describe your USP in at least 20 characters'),
  
  currentMarketingChannels: z.array(z.string()).min(1, 'Please select at least one channel'),
  successfulMarketingActivities: z.string().optional(),
  
  biggestMarketingChallenge: z.string().min(20, 'Please describe your biggest challenge in at least 20 characters'),
  
  monthlyMarketingBudget: z.string().min(1, 'Please select a budget range'),
  
  keyPerformanceIndicators: z.string().min(10, 'Please list the most important KPIs for you'),
  
  internalMarketingTeamSize: z.string().min(1, 'Please select your team size'),
  usedMarketingAgenciesBefore: z.enum(['yes', 'no']),
  
  toolsAndPlatforms: z.string().optional(),
  
  customerLifetimeValue: z.string().optional(),
  
  anythingElse: z.string().optional(),
  
  howYouHeard: z.string().optional(),

  preferredContactTime: z.string().min(1, 'Please select a preferred time'),
});


function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" size="lg" className="w-full" disabled={pending}>
            {pending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : <>Submit Audit Request <Send className="ml-2" /></>}
        </Button>
    );
}

const goalItems = [
  { id: "increase-leads", label: "Increase Leads & Sales" },
  { id: "boost-traffic", label: "Boost Website Traffic" },
  { id: "improve-brand-awareness", label: "Improve Brand Awareness" },
  { id: "enhance-engagement", label: "Enhance Social Media Engagement" },
  { id: "launch-product", label: "Launch a New Product/Service" },
  { id: "improve-roi", label: "Improve Marketing ROI" },
]

const channelItems = [
  { id: "seo", label: "SEO (Search Engine Optimization)" },
  { id: "social-media", label: "Social Media (Organic)" },
  { id: "ppc", label: "PPC (Google Ads, Social Ads)" },
  { id: "content-marketing", label: "Content Marketing (Blog, Videos)" },
  { id: "email-marketing", label: "Email Marketing" },
  { id: "other", label: "Other" },
]

export default function AuditPage() {
  const [state, formAction] = useActionState(submitAuditForm, { success: false, message: null, errors: {} });
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof auditFormSchema>>({
    resolver: zodResolver(auditFormSchema),
    defaultValues: {
      companyName: "",
      website: "",
      contactName: "",
      contactEmail: "",
      primaryGoals: [],
      targetAudience: "",
      topCompetitors: "",
      uniqueSellingProposition: "",
      currentMarketingChannels: [],
      successfulMarketingActivities: "",
      biggestMarketingChallenge: "",
      monthlyMarketingBudget: "",
      keyPerformanceIndicators: "",
      internalMarketingTeamSize: "",
      usedMarketingAgenciesBefore: undefined,
      toolsAndPlatforms: "",
      customerLifetimeValue: "",
      anythingElse: "",
      howYouHeard: "",
      preferredContactTime: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: "Success!",
          description: state.message,
        });
        setIsSubmitted(true);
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
  
  if (isSubmitted) {
      return (
          <>
            <Header />
            <main className="flex-1 py-16 sm:py-24 bg-background surreal-gradient">
                <div className="container mx-auto px-4 flex items-center justify-center min-h-[60vh]">
                    <AnimatedWrapper>
                        <Card className="max-w-2xl mx-auto text-center p-8 shadow-2xl">
                           <CardHeader>
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <PartyPopper className="w-12 h-12 text-green-600" />
                                </div>
                               <CardTitle className="text-3xl font-headline">Thank You!</CardTitle>
                               <CardDescription className="text-lg text-muted-foreground pt-2">
                                   Your audit request has been submitted successfully. Our team will review your information and reach out within 24-48 hours to schedule your complimentary strategy session.
                               </CardDescription>
                           </CardHeader>
                           <CardContent>
                                <p className="mb-6">In the meantime, feel free to explore our case studies to see how we've helped other businesses succeed.</p>
                               <div className="flex gap-4 justify-center">
                                    <Button asChild variant="outline">
                                        <Link href="/#case-studies">View Case Studies</Link>
                                    </Button>
                                    <Button asChild>
                                        <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">
                                            <Calendar className="mr-2" /> Book a Call Now
                                        </a>
                                    </Button>
                               </div>
                           </CardContent>
                        </Card>
                    </AnimatedWrapper>
                </div>
            </main>
            <Footer />
          </>
      )
  }

  return (
    <>
      <Header />
      <main className="flex-1 py-16 sm:py-24 bg-background surreal-gradient">
        <div className="container mx-auto px-4">
          <AnimatedWrapper>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-center text-foreground">
              Free Digital Marketing Audit
            </h1>
            <p className="mt-4 text-lg text-muted-foreground text-center max-w-3xl mx-auto">
              Unlock your business's potential. Fill out this form to receive a comprehensive, no-obligation audit of your digital presence from our experts. Let's build your success story together.
            </p>
          </AnimatedWrapper>
          <Card className="max-w-4xl mx-auto mt-12 p-6 sm:p-8 shadow-2xl">
            <CardContent className="p-0">
               <Form {...form}>
                <form action={formAction} className="space-y-10">
                    
                    {/* Section 1: Basic Information */}
                    <div className="space-y-6 p-6 border rounded-lg">
                        <h3 className="font-headline text-xl font-bold border-b pb-2">1. Your Business Details</h3>
                        <div className="grid sm:grid-cols-2 gap-6">
                            <FormField control={form.control} name="companyName" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Company Name</FormLabel>
                                    <FormControl><Input placeholder="Your Company Inc." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={form.control} name="website" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Website URL</FormLabel>
                                    <FormControl><Input placeholder="https://yourcompany.com" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                         <div className="grid sm:grid-cols-2 gap-6">
                            <FormField control={form.control} name="contactName" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Your Name</FormLabel>
                                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                             <FormField control={form.control} name="contactEmail" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Your Email</FormLabel>
                                    <FormControl><Input placeholder="john@yourcompany.com" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                    </div>

                    {/* Section 2: Goals & Audience */}
                    <div className="space-y-6 p-6 border rounded-lg">
                        <h3 className="font-headline text-xl font-bold border-b pb-2">2. Goals & Audience</h3>
                        <FormField control={form.control} name="primaryGoals" render={() => (
                            <FormItem>
                                <FormLabel>What are your primary business goals? (Select all that apply)</FormLabel>
                                <div className="grid sm:grid-cols-2 gap-4">
                                {goalItems.map((item) => (
                                  <FormField
                                    key={item.id}
                                    control={form.control}
                                    name="primaryGoals"
                                    render={({ field }) => (
                                      <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                        <FormControl>
                                          <Checkbox
                                            checked={field.value?.includes(item.id)}
                                            onCheckedChange={(checked) => {
                                              const updatedValue = checked
                                                ? [...(field.value ?? []), item.id]
                                                : (field.value ?? []).filter(
                                                    (value) => value !== item.id
                                                  );
                                              field.onChange(updatedValue);
                                            }}
                                          />
                                        </FormControl>
                                        <FormLabel className="font-normal">{item.label}</FormLabel>
                                      </FormItem>
                                    )}
                                  />
                                ))}
                                </div>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="targetAudience" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Describe your ideal customer or target audience.</FormLabel>
                                <FormControl><Textarea placeholder="e.g., Demographics, interests, pain points, motivations..." className="min-h-[100px]" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>

                     {/* Section 3: Competitive Landscape */}
                    <div className="space-y-6 p-6 border rounded-lg">
                        <h3 className="font-headline text-xl font-bold border-b pb-2">3. Competitive Landscape</h3>
                        <FormField control={form.control} name="topCompetitors" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Who are your top 3-5 competitors?</FormLabel>
                                <FormControl><Textarea placeholder="List their names or websites" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="uniqueSellingProposition" render={({ field }) => (
                            <FormItem>
                                <FormLabel>What makes your business unique compared to them? (Your USP)</FormLabel>
                                <FormControl><Textarea placeholder="e.g., Better pricing, unique features, superior customer service..." className="min-h-[100px]" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    
                    {/* Section 4: Current Marketing */}
                    <div className="space-y-6 p-6 border rounded-lg">
                         <h3 className="font-headline text-xl font-bold border-b pb-2">4. Your Current Marketing</h3>
                        <FormField control={form.control} name="currentMarketingChannels" render={() => (
                            <FormItem>
                                <FormLabel>Which digital marketing channels are you currently using?</FormLabel>
                                 <div className="grid sm:grid-cols-2 gap-4">
                                {channelItems.map((item) => (
                                  <FormField
                                    key={item.id}
                                    control={form.control}
                                    name="currentMarketingChannels"
                                    render={({ field }) => (
                                      <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                        <FormControl>
                                          <Checkbox
                                            checked={field.value?.includes(item.id)}
                                            onCheckedChange={(checked) => {
                                              const updatedValue = checked
                                                ? [...(field.value ?? []), item.id]
                                                : (field.value ?? []).filter(
                                                    (value) => value !== item.id
                                                  );
                                              field.onChange(updatedValue);
                                            }}
                                          />
                                        </FormControl>
                                        <FormLabel className="font-normal">{item.label}</FormLabel>
                                      </FormItem>
                                    )}
                                  />
                                ))}
                                </div>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="successfulMarketingActivities" render={({ field }) => (
                            <FormItem>
                                <FormLabel>What has been your most successful marketing activity so far? (Optional)</FormLabel>
                                <FormControl><Textarea placeholder="e.g., A specific campaign, a blog post that went viral..." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="biggestMarketingChallenge" render={({ field }) => (
                            <FormItem>
                                <FormLabel>What is your single biggest marketing challenge right now?</FormLabel>
                                <FormControl><Textarea placeholder="e.g., Not enough leads, low conversion rates, poor brand visibility..." className="min-h-[100px]" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    
                    {/* Section 5: Budget & KPIs */}
                    <div className="space-y-6 p-6 border rounded-lg">
                        <h3 className="font-headline text-xl font-bold border-b pb-2">5. Budget & Measurement</h3>
                        <FormField control={form.control} name="monthlyMarketingBudget" render={({ field }) => (
                            <FormItem>
                                <FormLabel>What is your approximate monthly budget for digital marketing?</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select a budget range" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="<2k">{'< $2,000 / month'}</SelectItem>
                                        <SelectItem value="2k-5k">$2,000 - $5,000 / month</SelectItem>
                                        <SelectItem value="5k-10k">$5,000 - $10,000 / month</SelectItem>
                                        <SelectItem value="10k-25k">$10,000 - $25,000 / month</SelectItem>
                                        <SelectItem value="25k+">{'> $25,000 / month'}</SelectItem>
                                        <SelectItem value="not-sure">Not Sure / Varies</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="keyPerformanceIndicators" render={({ field }) => (
                            <FormItem>
                                <FormLabel>How do you measure marketing success? (Your KPIs)</FormLabel>
                                <FormControl><Textarea placeholder="e.g., Website traffic, # of leads, conversion rate, Cost Per Acquisition (CPA), Return On Ad Spend (ROAS)..." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                         <FormField control={form.control} name="customerLifetimeValue" render={({ field }) => (
                            <FormItem>
                                <FormLabel>What is the estimated Lifetime Value (LTV) of a new customer? (Optional)</FormLabel>
                                <FormControl><Input placeholder="e.g., $500, $5,000, or a description" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    
                    {/* Section 6: Team & Resources */}
                    <div className="space-y-6 p-6 border rounded-lg">
                        <h3 className="font-headline text-xl font-bold border-b pb-2">6. Team & History</h3>
                         <FormField control={form.control} name="internalMarketingTeamSize" render={({ field }) => (
                            <FormItem>
                                <FormLabel>What is the size of your internal marketing team?</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select team size" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="none">No dedicated marketing staff</SelectItem>
                                        <SelectItem value="1">1 person</SelectItem>
                                        <SelectItem value="2-4">2-4 people</SelectItem>
                                        <SelectItem value="5+">5+ people</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="usedMarketingAgenciesBefore" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Have you worked with a marketing agency before?</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex items-center space-x-4"
                                    >
                                        <FormItem className="flex items-center space-x-2 space-y-0">
                                            <FormControl><RadioGroupItem value="yes" /></FormControl>
                                            <FormLabel className="font-normal">Yes</FormLabel>
                                        </FormItem>
                                        <FormItem className="flex items-center space-x-2 space-y-0">
                                            <FormControl><RadioGroupItem value="no" /></FormControl>
                                            <FormLabel className="font-normal">No</FormLabel>
                                        </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                         )} />
                        <FormField control={form.control} name="toolsAndPlatforms" render={({ field }) => (
                            <FormItem>
                                <FormLabel>What marketing/analytics tools do you currently use? (Optional)</FormLabel>
                                <FormControl><Textarea placeholder="e.g., Google Analytics, HubSpot, Mailchimp, SEMrush..." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>

                    {/* Section 7: Final Details */}
                    <div className="space-y-6 p-6 border rounded-lg">
                        <h3 className="font-headline text-xl font-bold border-b pb-2">7. Final Touches</h3>
                         <FormField control={form.control} name="anythingElse" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Is there anything else you'd like us to know? (Optional)</FormLabel>
                                <FormControl><Textarea placeholder="Any specific concerns, upcoming launches, or additional context." className="min-h-[120px]" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="howYouHeard" render={({ field }) => (
                            <FormItem>
                                <FormLabel>How did you hear about us? (Optional)</FormLabel>
                                <FormControl><Input placeholder="e.g., Google, a referral, social media..." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="preferredContactTime" render={({ field }) => (
                            <FormItem>
                                <FormLabel>What's the best time to reach you for a follow-up call?</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select a time window" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="morning-9-12">Morning (9 AM - 12 PM, your time)</SelectItem>
                                        <SelectItem value="afternoon-12-3">Afternoon (12 PM - 3 PM, your time)</SelectItem>
                                        <SelectItem value="afternoon-3-5">Late Afternoon (3 PM - 5 PM, your time)</SelectItem>
                                        <SelectItem value="anytime">Anytime during business hours</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    
                    <SubmitButton />
                </form>
               </Form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
