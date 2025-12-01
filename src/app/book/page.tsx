
'use client';

import { useState, useMemo, useEffect, useActionState, startTransition } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { add, format, set, isBefore, isToday } from 'date-fns';
import { useFirebase, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

import { submitBooking } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

import { Calendar as CalendarIcon, Clock, Loader2, ChevronLeft, ChevronRight, CheckCircle, User, Mail, Phone, Edit3, ArrowLeft } from 'lucide-react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import AnimatedWrapper from '@/components/ui/animated-wrapper';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Skeleton } from '@/components/ui/skeleton';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useFormStatus } from 'react-dom';

const bookingFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  meetingType: z.string().min(1, 'Please select a meeting type'),
  notes: z.string().optional(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  timezone: z.string(),
  duration: z.coerce.number(),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

const DUMMY_ADMIN_SETTINGS = {
  workingHours: [
    { day: 'Monday', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    { day: 'Tuesday', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    { day: 'Wednesday', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    { day: 'Thursday', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'] },
    { day: 'Friday', slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00'] },
  ],
  blackoutDates: ['2024-12-25', '2025-01-01'],
  bufferTime: 15,
  minBookingTime: 2, // hours in advance
  maxBookingTime: 30, // days in advance
};

const MEETING_DURATION = 30; // Default meeting duration in minutes

function TimeSlotsSkeleton() {
    return (
        <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
            ))}
        </div>
    )
}

function TimeSlotSelector({ selectedDate, adminSettings, isLoading, onSlotSelect, selectedSlot }: any) {
    const availableSlots = useMemo(() => {
        if (!selectedDate || !adminSettings?.workingHours) return [];

        const dayOfWeek = format(selectedDate, 'EEEE'); // e.g., "Monday"
        const daySettings = adminSettings.workingHours.find((d: any) => d.day === dayOfWeek);

        if (!daySettings) return [];
        
        const now = new Date();
        const minBookingTime = add(now, { hours: adminSettings.minBookingTime || 2 });

        return daySettings.slots.filter((slot: string) => {
            const [hour, minute] = slot.split(':');
            const slotDateTime = set(selectedDate, { hours: parseInt(hour, 10), minutes: parseInt(minute, 10) });
            return isBefore(minBookingTime, slotDateTime);
        });

    }, [selectedDate, adminSettings]);

    if (isLoading) return <TimeSlotsSkeleton />;

    if (!selectedDate) {
        return (
            <div className="text-center text-muted-foreground py-8">
                <p>Please select a date to see available times.</p>
            </div>
        )
    }
    
    if (availableSlots.length === 0) {
        return (
            <div className="text-center text-muted-foreground py-8">
                <p>No available slots for this day.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-3 gap-2">
            {availableSlots.map((slot: string) => (
                <Button 
                    key={slot}
                    variant={selectedSlot === slot ? 'default' : 'outline'}
                    onClick={() => onSlotSelect(slot)}
                >
                    {slot}
                </Button>
            ))}
        </div>
    );
}

function SubmitButton({ isSubmitting }: { isSubmitting: boolean }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="flex-1" disabled={pending || isSubmitting}>
            {pending || isSubmitting ? <><Loader2 className="mr-2 animate-spin" />Confirming...</> : 'Confirm Booking'}
        </Button>
    )
}

function BookingForm({ form, selectedDate, selectedTime, onBack }: { form: any, selectedDate: Date, selectedTime: string, onBack: () => void }) {
    const [hour, minute] = selectedTime.split(':');
    const startTime = set(selectedDate, { hours: parseInt(hour, 10), minutes: parseInt(minute, 10) });
    const endTime = add(startTime, { minutes: MEETING_DURATION });
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return (
        <Form {...form}>
            <div className="space-y-6">
                {/* Hidden fields to pass along booking time details */}
                <input type="hidden" {...form.register("startTime")} value={startTime.toISOString()} />
                <input type="hidden" {...form.register("endTime")} value={endTime.toISOString()} />
                <input type="hidden" {...form.register("timezone")} value={timezone} />
                <input type="hidden" {...form.register("duration")} value={MEETING_DURATION} />

                <div className="grid sm:grid-cols-2 gap-4">
                    <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl><Input placeholder="john@example.com" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
                <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Phone Number (Optional)</FormLabel>
                        <FormControl><Input placeholder="+1 (555) 123-4567" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="meetingType" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Purpose of Meeting</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select a purpose" /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="consultation">Initial Consultation</SelectItem>
                                <SelectItem value="demo">Product Demo</SelectItem>
                                <SelectItem value="support">Support Request</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="notes" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Additional Notes (Optional)</FormLabel>
                        <FormControl><Textarea placeholder="Anything else we should know?" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />

                <div className="flex flex-col-reverse sm:flex-row gap-4">
                    <Button type="button" variant="outline" onClick={onBack}>
                        <ArrowLeft className="mr-2" /> Back
                    </Button>
                    <SubmitButton isSubmitting={form.formState.isSubmitting} />
                </div>
            </div>
        </Form>
    );
}

function ConfirmationScreen({ bookingDetails, onBookAnother }: { bookingDetails: any, onBookAnother: () => void }) {
    if (!bookingDetails) return null;
    return (
        <div className="text-center p-8">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="font-headline text-2xl font-bold">Booking Confirmed!</h3>
            <p className="text-muted-foreground mt-2 mb-6">A confirmation email has been sent to you.</p>
            <Card className="text-left p-4 bg-secondary/50">
                <p><strong>What:</strong> {bookingDetails.duration} Minute Meeting</p>
                <p><strong>When:</strong> {format(new Date(bookingDetails.startTime), 'EEEE, LLLL d, yyyy')} at {format(new Date(bookingDetails.startTime), 'p')}</p>
                <p><strong>Timezone:</strong> {bookingDetails.timezone}</p>
            </Card>
            <Button onClick={onBookAnother} className="mt-8">Book Another Appointment</Button>
        </div>
    )
}

export default function BookCallPage() {
    const { firestore } = useFirebase();
    const [state, formAction] = useActionState(submitBooking, { success: false, message: null, errors: {} });
    const { toast } = useToast();
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const adminSettingsRef = useMemoFirebase(() => {
        if (!firestore) return null;
        return doc(firestore, 'adminSettings', 'global');
    }, [firestore]);

    const { data: adminSettings, isLoading: isLoadingSettings } = useDoc(adminSettingsRef);
    
    const [currentStep, setCurrentStep] = useState(1); // 1: Select Time, 2: Enter Details, 3: Confirmation
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);
    const [lastBooking, setLastBooking] = useState<any>(null);

    const form = useForm<BookingFormValues>({
        resolver: zodResolver(bookingFormSchema),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            meetingType: 'consultation',
            notes: '',
            startTime: '',
            endTime: '',
            timezone: '',
            duration: 0,
        },
    });
    
    // Defer date calculation to client-side only
    const today = useMemo(() => isClient ? new Date() : new Date(0), [isClient]);
    const maxBookableDate = useMemo(() => isClient ? add(today, { days: (adminSettings || DUMMY_ADMIN_SETTINGS).maxBookingTime }) : new Date(0), [today, adminSettings, isClient]);
    
    const disabledDays = useMemo(() => {
        if (!isClient) return [{before: new Date(0)}];
        const disabled: (Date | { before: Date })[] = [{ before: today }];
        const blackout = (adminSettings || DUMMY_ADMIN_SETTINGS).blackoutDates;
        if (blackout) {
            disabled.push(...blackout.map((d: string) => new Date(d + 'T00:00:00')));
        }
        return disabled;
    }, [adminSettings, today, isClient]);
    
    useEffect(() => {
        if (state?.success) {
            toast({ title: 'Success!', description: state.message || "Your booking has been confirmed." });
            
            const formValues = form.getValues();
            const [hour, minute] = selectedTime!.split(':');
            const startTime = set(selectedDate!, { hours: parseInt(hour), minutes: parseInt(minute) });
            const endTime = add(startTime, { minutes: MEETING_DURATION });

            const fullBookingDetails = {
                ...formValues,
                startTime: startTime.toISOString(),
                endTime: endTime.toISOString(),
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                duration: MEETING_DURATION,
            };
            setLastBooking(fullBookingDetails);
            setCurrentStep(3);
            form.reset();
        } else if (state?.message) {
            toast({
                variant: 'destructive',
                title: 'Oops! Something went wrong.',
                description: state.message,
            });
        }
    }, [state, toast, form, selectedDate, selectedTime]);

    const handleDateSelect = (date: Date | undefined) => {
        if (date) {
            if (isClient && isBefore(date, today) && !isToday(date)) return;
            setSelectedDate(date);
            setSelectedTime(undefined);
        }
    }

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        setCurrentStep(2);
    }

    const handleBackToScheduler = () => {
        setCurrentStep(1);
    }
    
    const handleBookAnother = () => {
        setCurrentStep(1);
        setSelectedDate(undefined);
        setSelectedTime(undefined);
        setLastBooking(null);
    }

    const renderStep = () => {
        if (!isClient) {
            return (
                <div className="grid md:grid-cols-2">
                    <div className="p-6 flex justify-center border-b md:border-b-0 md:border-r">
                       <Skeleton className="h-[300px] w-full" />
                    </div>
                    <div className="p-6 bg-secondary/50">
                        <h3 className="font-semibold text-lg mb-4 text-center">
                           Available Times
                        </h3>
                        <TimeSlotsSkeleton />
                    </div>
                </div>
            );
        }

        switch (currentStep) {
            case 1:
                return (
                    <div className="grid md:grid-cols-2">
                        <div className="p-6 flex justify-center border-b md:border-b-0 md:border-r">
                            <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={handleDateSelect}
                                disabled={disabledDays}
                                toDate={maxBookableDate}
                                className="rounded-md"
                            />
                        </div>
                        <div className="p-6 bg-secondary/50">
                            <h3 className="font-semibold text-lg mb-4 text-center">
                                {selectedDate ? format(selectedDate, 'EEEE, LLLL d') : 'Available Times'}
                            </h3>
                            <TimeSlotSelector 
                                selectedDate={selectedDate}
                                adminSettings={adminSettings || DUMMY_ADMIN_SETTINGS}
                                isLoading={isLoadingSettings}
                                onSlotSelect={handleTimeSelect}
                                selectedSlot={selectedTime}
                            />
                        </div>
                    </div>
                );
            case 2:
                if (!selectedDate || !selectedTime) {
                    setCurrentStep(1); // Should not happen, but as a safeguard
                    return null;
                }
                return (
                     <form action={(formData) => startTransition(() => formAction(formData))}>
                        <div className="p-8">
                            <div className="mb-6 border-b pb-4">
                                <h3 className="font-semibold">Selected Time:</h3>
                                <p className="text-primary font-bold text-lg">{format(selectedDate, 'EEEE, LLLL d, yyyy')} at {selectedTime}</p>

                                <p className="text-sm text-muted-foreground">Timezone: {Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
                            </div>
                            <BookingForm form={form} selectedDate={selectedDate} selectedTime={selectedTime} onBack={handleBackToScheduler} />
                        </div>
                    </form>
                );
            case 3:
                return <ConfirmationScreen bookingDetails={lastBooking} onBookAnother={handleBookAnother} />
            default:
                return null;
        }
    }


    return (
        <>
            <Header />
            <main className="flex-1 py-16 sm:py-24 bg-background surreal-gradient">
                <div className="container mx-auto px-4">
                    <AnimatedWrapper>
                        <Card className="max-w-4xl w-full mx-auto shadow-2xl overflow-hidden">
                            {currentStep < 3 && (
                                <CardHeader className="text-center border-b">
                                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CalendarIcon className="w-12 h-12 text-primary" />
                                    </div>
                                    <CardTitle className="text-3xl font-headline">Book a Consultation</CardTitle>
                                    <CardDescription className="text-lg text-muted-foreground pt-2">
                                        {currentStep === 1 ? 'Select a date and time that works for you.' : 'Please provide your details to confirm.'}
                                    </CardDescription>
                                </CardHeader>
                            )}
                            <CardContent className="p-0">
                                {renderStep()}
                            </CardContent>
                        </Card>
                    </AnimatedWrapper>
                </div>
            </main>
            <Footer />
        </>
    );
}
