'use client';

import { useState, useMemo } from 'react';
import { add, format, eachDayOfInterval, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isBefore, isToday, set } from 'date-fns';
import { useFirestore } from '@/firebase/provider';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc } from 'firebase/firestore';

import { Calendar as CalendarIcon, Clock, Loader2, ChevronLeft, ChevronRight, CheckCircle, AlertCircle, X, User, Mail, Phone, Calendar as CalendarIconAlt, Edit3 } from 'lucide-react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import AnimatedWrapper from '@/components/ui/animated-wrapper';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Skeleton } from '@/components/ui/skeleton';

// Dummy data for admin settings until the admin panel is built
// We will fetch this from Firestore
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
        
        // Filter out past time slots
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


export default function BookCallPage() {
    const firestore = useFirestore();
    const adminSettingsRef = useMemo(() => {
        if (!firestore) return null;
        return doc(firestore, 'adminSettings', 'global');
    }, [firestore]);

    const { data: adminSettings, isLoading: isLoadingSettings } = useDoc(adminSettingsRef);

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
    const [selectedTime, setSelectedTime] = useState<string | undefined>(undefined);
    
    const today = new Date();
    const maxBookableDate = add(today, { days: adminSettings?.maxBookingTime || 30 });
    
    const disabledDays = useMemo(() => {
        const disabled = [{ before: today }];
        if (adminSettings?.blackoutDates) {
            disabled.push(...adminSettings.blackoutDates.map((d: any) => new Date(d)));
        }
        return disabled;
    }, [adminSettings, today]);
    
    const handleDateSelect = (date: Date | undefined) => {
        if (date) {
            if (isBefore(date, today) && !isToday(date)) return;
            setSelectedDate(date);
            setSelectedTime(undefined); // Reset time when date changes
        }
    }

    return (
        <>
            <Header />
            <main className="flex-1 py-16 sm:py-24 bg-background surreal-gradient">
                <div className="container mx-auto px-4">
                    <AnimatedWrapper>
                        <Card className="max-w-4xl w-full mx-auto shadow-2xl overflow-hidden">
                            <CardHeader className="text-center border-b">
                                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CalendarIcon className="w-12 h-12 text-primary" />
                                </div>
                                <CardTitle className="text-3xl font-headline">Book a Consultation</CardTitle>
                                <CardDescription className="text-lg text-muted-foreground pt-2">
                                    Select a date and time that works for you.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="grid md:grid-cols-2">
                                    <div className="p-6 flex justify-center">
                                        <Calendar
                                            mode="single"
                                            selected={selectedDate}
                                            onSelect={handleDateSelect}
                                            disabled={disabledDays}
                                            toDate={maxBookableDate}
                                            className="rounded-md"
                                        />
                                    </div>
                                    <div className="p-6 border-l bg-secondary/50">
                                        <h3 className="font-semibold text-lg mb-4 text-center">
                                            {selectedDate ? format(selectedDate, 'EEEE, LLLL d') : 'Available Times'}
                                        </h3>
                                        <TimeSlotSelector 
                                            selectedDate={selectedDate}
                                            adminSettings={adminSettings || DUMMY_ADMIN_SETTINGS}
                                            isLoading={isLoadingSettings}
                                            onSlotSelect={setSelectedTime}
                                            selectedSlot={selectedTime}
                                        />
                                    </div>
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
